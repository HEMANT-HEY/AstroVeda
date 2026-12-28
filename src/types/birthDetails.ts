export type GenderOption = "male" | "female" | "other" | "";

export interface BirthDetails {
  fullName?: string;
  gender?: GenderOption;
  birthDate: string; // YYYY-MM-DD
  birthHour: number; // 0..23
  birthMinute: number; // 0..59
  birthSecond?: number; // 0..59
  city: string;
  state: string;
  country: string;
  latitude: number; // -90..90
  longitude: number; // -180..180
  timezone: string; // IANA timezone string
  submittedAt: string; // ISO timestamp
}

export interface BirthDetailsFormValues {
  fullName: string;
  gender: GenderOption;
  birthDate: string;
  birthHour: string;
  birthMinute: string;
  birthSecond: string;
  city: string;
  state: string;
  country: string;
  latitude: string;
  longitude: string;
  timezone: string;
}

export type BirthDetailsErrors = Partial<
  Record<keyof BirthDetailsFormValues | "form", string>
>;

export const BIRTH_DETAILS_STORAGE_KEY = "astroveda:birthDetails";

/**
 * Service interface prepared for Phase 5 (Astronomical Calculation Engine).
 * No mock planetary longitudes or fake Kundli outputs are returned here.
 */
export interface BirthChartPlaceholderResult {
  status: "engine-pending";
  birthDetails: BirthDetails;
  message: string;
}

export interface BirthChartService {
  calculateChart(details: BirthDetails): Promise<BirthChartPlaceholderResult>;
}

/**
 * Pure validation helper for the Janam Kundli birth details form.
 * Can be executed in browser or Node unit tests.
 */
export function validateBirthDetails(
  values: BirthDetailsFormValues,
  now: Date = new Date()
): { valid: boolean; errors: BirthDetailsErrors; data?: BirthDetails } {
  const errors: BirthDetailsErrors = {};

  // 1. Date of birth required & cannot be in the future
  if (!values.birthDate || !/^\d{4}-\d{2}-\d{2}$/.test(values.birthDate)) {
    errors.birthDate = "Please enter a valid date of birth (YYYY-MM-DD).";
  } else {
    const [year, month, day] = values.birthDate.split("-").map(Number);
    const parsedDate = new Date(year, month - 1, day);
    const isRealCalendarDate =
      parsedDate.getFullYear() === year &&
      parsedDate.getMonth() === month - 1 &&
      parsedDate.getDate() === day;

    if (!isRealCalendarDate || year < 1900) {
      errors.birthDate = "Please enter a valid calendar date from 1900 onwards.";
    } else {
      const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
      if (parsedDate > todayEnd) {
        errors.birthDate = "Date of birth cannot be in the future.";
      }
    }
  }

  // 2. Time validation
  const hour = Number(values.birthHour);
  if (
    values.birthHour.trim() === "" ||
    !Number.isInteger(hour) ||
    hour < 0 ||
    hour > 23
  ) {
    errors.birthHour = "Hour must be an integer between 0 and 23.";
  }

  const minute = Number(values.birthMinute);
  if (
    values.birthMinute.trim() === "" ||
    !Number.isInteger(minute) ||
    minute < 0 ||
    minute > 59
  ) {
    errors.birthMinute = "Minute must be an integer between 0 and 59.";
  }

  let second: number | undefined = undefined;
  if (values.birthSecond.trim() !== "") {
    const parsedSec = Number(values.birthSecond);
    if (!Number.isInteger(parsedSec) || parsedSec < 0 || parsedSec > 59) {
      errors.birthSecond = "Second must be an integer between 0 and 59.";
    } else {
      second = parsedSec;
    }
  }

  // Future timestamp check for today's date
  if (
    !errors.birthDate &&
    !errors.birthHour &&
    !errors.birthMinute &&
    !errors.birthSecond
  ) {
    const [year, month, day] = values.birthDate.split("-").map(Number);
    const candidate = new Date(year, month - 1, day, hour, minute, second ?? 0);
    if (candidate > now) {
      errors.birthHour = "Birth date and time cannot be in the future.";
    }
  }

  // 3. Location validation
  const city = values.city.trim();
  const state = values.state.trim();
  const country = values.country.trim();

  if (city.length < 2) {
    errors.city = "Please enter or select a valid city name.";
  }
  if (!state) {
    errors.state = "Please select or enter a state / region.";
  }
  if (!country) {
    errors.country = "Please select a country.";
  }

  // 4. Coordinates validation
  const lat = Number(values.latitude);
  if (
    values.latitude.trim() === "" ||
    !Number.isFinite(lat) ||
    lat < -90 ||
    lat > 90
  ) {
    errors.latitude = "Latitude must be a number between -90 and 90.";
  }

  const lng = Number(values.longitude);
  if (
    values.longitude.trim() === "" ||
    !Number.isFinite(lng) ||
    lng < -180 ||
    lng > 180
  ) {
    errors.longitude = "Longitude must be a number between -180 and 180.";
  }

  // 5. Timezone validation
  const timezone = values.timezone.trim();
  if (!timezone) {
    errors.timezone = "Please select a timezone.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  const data: BirthDetails = {
    fullName: values.fullName.trim() || undefined,
    gender: values.gender || undefined,
    birthDate: values.birthDate,
    birthHour: hour,
    birthMinute: minute,
    birthSecond: second,
    city,
    state,
    country,
    latitude: Number(lat.toFixed(4)),
    longitude: Number(lng.toFixed(4)),
    timezone,
    submittedAt: now.toISOString(),
  };

  return { valid: true, errors: {}, data };
}
