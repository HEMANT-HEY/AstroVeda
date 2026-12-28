"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Compass,
  Loader2,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";
import {
  BIRTH_DETAILS_STORAGE_KEY,
  validateBirthDetails,
  type BirthDetailsErrors,
  type BirthDetailsFormValues,
  type GenderOption,
} from "@/types/birthDetails";
import {
  COUNTRIES,
  INDIAN_STATES,
  LOCAL_CITIES,
  TIMEZONE_OPTIONS,
  type GeoCity,
} from "@/data/geoData";

const INITIAL_VALUES: BirthDetailsFormValues = {
  fullName: "",
  gender: "",
  birthDate: "",
  birthHour: "06",
  birthMinute: "30",
  birthSecond: "",
  city: "",
  state: "",
  country: "India",
  latitude: "",
  longitude: "",
  timezone: "Asia/Kolkata",
};

export default function BirthDetailsForm() {
  const router = useRouter();
  const [values, setValues] = useState<BirthDetailsFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<BirthDetailsErrors>({});
  const [locationMode, setLocationMode] = useState<"search" | "manual">("search");
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  // Today's local YYYY-MM-DD max attribute for the date input
  const maxDate = useMemo(() => {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }, []);

  // Pre-fill previously stored BirthDetails if user returns to edit
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BIRTH_DETAILS_STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (parsed && parsed.birthDate) {
        setValues({
          fullName: parsed.fullName ?? "",
          gender: (parsed.gender ?? "") as GenderOption,
          birthDate: parsed.birthDate ?? "",
          birthHour: String(parsed.birthHour ?? "06").padStart(2, "0"),
          birthMinute: String(parsed.birthMinute ?? "30").padStart(2, "0"),
          birthSecond:
            parsed.birthSecond !== undefined ? String(parsed.birthSecond) : "",
          city: parsed.city ?? "",
          state: parsed.state ?? "",
          country: parsed.country ?? "India",
          latitude: parsed.latitude !== undefined ? String(parsed.latitude) : "",
          longitude:
            parsed.longitude !== undefined ? String(parsed.longitude) : "",
          timezone: parsed.timezone ?? "Asia/Kolkata",
        });
        setQuery(parsed.city ?? "");
      }
    } catch {
      // Ignore malformed storage entries safely
    }
  }, []);

  const filteredCities = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return LOCAL_CITIES.slice(0, 8);
    return LOCAL_CITIES.filter(
      (c) =>
        c.city.toLowerCase().includes(term) ||
        c.state.toLowerCase().includes(term) ||
        c.country.toLowerCase().includes(term)
    ).slice(0, 10);
  }, [query]);

  const updateField = <K extends keyof BirthDetailsFormValues>(
    field: K,
    value: BirthDetailsFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        delete next.form;
        return next;
      });
    }
  };

  const selectCity = (item: GeoCity) => {
    setValues((prev) => ({
      ...prev,
      city: item.city,
      state: item.state,
      country: item.country,
      latitude: String(item.latitude),
      longitude: String(item.longitude),
      timezone: item.timezone,
    }));
    setQuery(`${item.city}, ${item.state}`);
    setDropdownOpen(false);
    setErrors((prev) => {
      const next = { ...prev };
      delete next.city;
      delete next.state;
      delete next.country;
      delete next.latitude;
      delete next.longitude;
      delete next.timezone;
      delete next.form;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submittingRef.current) return;

    const result = validateBirthDetails(values);
    if (!result.valid || !result.data) {
      setErrors({
        ...result.errors,
        form: "Please review the highlighted fields before continuing.",
      });
      return;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setErrors({});

    try {
      window.localStorage.setItem(
        BIRTH_DETAILS_STORAGE_KEY,
        JSON.stringify(result.data)
      );
      // Brief intentional transition so the loading state & duplicate-submit guard are clear
      await new Promise((resolve) => setTimeout(resolve, 250));
      router.push("/kundli/result");
    } catch {
      setErrors({
        form: "Unable to save birth details locally. Please check browser storage permissions and try again.",
      });
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-cosmic rounded-3xl p-6 sm:p-9"
    >
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#B9B4D5]/15 pb-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#F5C76A]/35 bg-[#F5C76A]/12 text-[#F5C76A]">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F7F3FF]">
              Enter Birth Details
            </h2>
            <p className="text-xs text-[#B9B4D5]">
              Stored privately in your browser • No paid geocoding APIs required
            </p>
          </div>
        </div>
        <span className="rounded-full border border-[#3DD9A5]/35 bg-[#3DD9A5]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#3DD9A5]">
          Live Engine
        </span>
      </div>

      {/* Form-level error banner */}
      {errors.form && (
        <div
          role="alert"
          className="mb-6 flex items-center gap-2.5 rounded-2xl border border-[#E85D4A]/50 bg-[#E85D4A]/12 px-4 py-3 text-xs text-[#FFD2CC]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-[#E85D4A]" />
          <span>{errors.form}</span>
        </div>
      )}

      {/* Personal Details */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="bd-name"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
          >
            Full Name{" "}
            <span className="font-normal text-[#B9B4D5]/65">(Optional)</span>
          </label>
          <input
            id="bd-name"
            type="text"
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            placeholder="e.g. Aarav Sharma"
            className="cosmic-input"
            autoComplete="name"
          />
        </div>

        <div>
          <label
            htmlFor="bd-gender"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
          >
            Gender{" "}
            <span className="font-normal text-[#B9B4D5]/65">(Optional)</span>
          </label>
          <select
            id="bd-gender"
            value={values.gender}
            onChange={(e) => updateField("gender", e.target.value as GenderOption)}
            className="cosmic-input"
          >
            <option value="" className="bg-[#090B24]">
              Prefer not to specify
            </option>
            <option value="male" className="bg-[#090B24]">
              Male
            </option>
            <option value="female" className="bg-[#090B24]">
              Female
            </option>
            <option value="other" className="bg-[#090B24]">
              Other
            </option>
          </select>
        </div>
      </div>

      {/* Date & Time of Birth */}
      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <label
            htmlFor="bd-date"
            className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
          >
            Date of Birth <span className="text-[#E85D4A]">*</span>
          </label>
          <input
            id="bd-date"
            type="date"
            max={maxDate}
            min="1900-01-01"
            value={values.birthDate}
            onChange={(e) => updateField("birthDate", e.target.value)}
            aria-invalid={Boolean(errors.birthDate)}
            aria-describedby={errors.birthDate ? "err-bd-date" : undefined}
            className={`cosmic-input [color-scheme:dark] ${
              errors.birthDate ? "!border-[#E85D4A]" : ""
            }`}
          />
          {errors.birthDate && (
            <p id="err-bd-date" className="mt-1.5 text-[11px] text-[#FF9C90]">
              {errors.birthDate}
            </p>
          )}
        </div>

        <div className="sm:col-span-7">
          <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]">
            Exact Time of Birth (24-Hour){" "}
            <span className="text-[#E85D4A]">*</span>
          </span>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <input
                id="bd-hour"
                type="number"
                min={0}
                max={23}
                placeholder="HH (0-23)"
                aria-label="Birth Hour"
                value={values.birthHour}
                onChange={(e) => updateField("birthHour", e.target.value)}
                aria-invalid={Boolean(errors.birthHour)}
                className={`cosmic-input text-center ${
                  errors.birthHour ? "!border-[#E85D4A]" : ""
                }`}
              />
              <span className="mt-1 block text-center text-[10px] text-[#B9B4D5]/70">
                Hour
              </span>
            </div>
            <div>
              <input
                id="bd-minute"
                type="number"
                min={0}
                max={59}
                placeholder="MM (0-59)"
                aria-label="Birth Minute"
                value={values.birthMinute}
                onChange={(e) => updateField("birthMinute", e.target.value)}
                aria-invalid={Boolean(errors.birthMinute)}
                className={`cosmic-input text-center ${
                  errors.birthMinute ? "!border-[#E85D4A]" : ""
                }`}
              />
              <span className="mt-1 block text-center text-[10px] text-[#B9B4D5]/70">
                Minute
              </span>
            </div>
            <div>
              <input
                id="bd-second"
                type="number"
                min={0}
                max={59}
                placeholder="SS (opt)"
                aria-label="Birth Second"
                value={values.birthSecond}
                onChange={(e) => updateField("birthSecond", e.target.value)}
                aria-invalid={Boolean(errors.birthSecond)}
                className={`cosmic-input text-center ${
                  errors.birthSecond ? "!border-[#E85D4A]" : ""
                }`}
              />
              <span className="mt-1 block text-center text-[10px] text-[#B9B4D5]/70">
                Second (opt)
              </span>
            </div>
          </div>
          {(errors.birthHour || errors.birthMinute || errors.birthSecond) && (
            <p className="mt-1.5 text-[11px] text-[#FF9C90]">
              {errors.birthHour || errors.birthMinute || errors.birthSecond}
            </p>
          )}
        </div>
      </div>

      {/* Birthplace Section */}
      <div className="mt-8 rounded-2xl border border-[#B9B4D5]/15 bg-[#090B24]/45 p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#48D9E8]">
            <MapPin className="h-4 w-4" />
            Birthplace & Coordinates
          </div>

          <div className="inline-flex rounded-xl border border-[#B9B4D5]/20 bg-[#101535]/70 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => setLocationMode("search")}
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                locationMode === "search"
                  ? "bg-[#25205B] text-[#F5C76A]"
                  : "text-[#B9B4D5] hover:text-[#F7F3FF]"
              }`}
            >
              Search City
            </button>
            <button
              type="button"
              onClick={() => setLocationMode("manual")}
              className={`rounded-lg px-3 py-1.5 font-medium transition ${
                locationMode === "manual"
                  ? "bg-[#25205B] text-[#F5C76A]"
                  : "text-[#B9B4D5] hover:text-[#F7F3FF]"
              }`}
            >
              Manual Entry
            </button>
          </div>
        </div>

        {/* City Search Autocomplete */}
        {locationMode === "search" && (
          <div className="relative mb-5">
            <label
              htmlFor="bd-city-search"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Search Local City Dataset
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#48D9E8]" />
              <input
                id="bd-city-search"
                type="text"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDropdownOpen(true);
                }}
                placeholder="Type Varanasi, Mumbai, New Delhi, London, New York..."
                className="cosmic-input pl-9"
              />
            </div>

            {dropdownOpen && (
              <div className="absolute z-30 mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-[#F5C76A]/35 bg-[#0D1132]/98 p-1.5 shadow-2xl backdrop-blur-xl">
                {filteredCities.length === 0 ? (
                  <p className="px-3 py-3 text-xs text-[#B9B4D5]">
                    No match in local dataset. Switch to{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        setLocationMode("manual");
                        updateField("city", query);
                      }}
                      className="font-semibold text-[#F5C76A] underline"
                    >
                      Manual Entry
                    </button>{" "}
                    to add custom coordinates.
                  </p>
                ) : (
                  filteredCities.map((item) => (
                    <button
                      key={`${item.city}-${item.country}`}
                      type="button"
                      onClick={() => selectCity(item)}
                      className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-xs transition hover:bg-[#25205B]/75"
                    >
                      <span>
                        <strong className="text-[#F7F3FF]">{item.city}</strong>
                        <span className="text-[#B9B4D5]">
                          , {item.state}, {item.country}
                        </span>
                      </span>
                      <span className="text-[10px] text-[#48D9E8]">
                        {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* Structured City / State / Country fields */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="bd-city"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              City <span className="text-[#E85D4A]">*</span>
            </label>
            <input
              id="bd-city"
              type="text"
              value={values.city}
              onChange={(e) => updateField("city", e.target.value)}
              placeholder="City name"
              aria-invalid={Boolean(errors.city)}
              className={`cosmic-input ${errors.city ? "!border-[#E85D4A]" : ""}`}
            />
            {errors.city && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.city}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="bd-state"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              State / Region <span className="text-[#E85D4A]">*</span>
            </label>
            {values.country === "India" ? (
              <select
                id="bd-state"
                value={values.state}
                onChange={(e) => updateField("state", e.target.value)}
                aria-invalid={Boolean(errors.state)}
                className={`cosmic-input ${errors.state ? "!border-[#E85D4A]" : ""}`}
              >
                <option value="" className="bg-[#090B24]">
                  Select Indian state
                </option>
                {INDIAN_STATES.map((st) => (
                  <option key={st} value={st} className="bg-[#090B24]">
                    {st}
                  </option>
                ))}
              </select>
            ) : (
              <input
                id="bd-state"
                type="text"
                value={values.state}
                onChange={(e) => updateField("state", e.target.value)}
                placeholder="State / Province"
                aria-invalid={Boolean(errors.state)}
                className={`cosmic-input ${errors.state ? "!border-[#E85D4A]" : ""}`}
              />
            )}
            {errors.state && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.state}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="bd-country"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Country <span className="text-[#E85D4A]">*</span>
            </label>
            <select
              id="bd-country"
              value={values.country}
              onChange={(e) => updateField("country", e.target.value)}
              aria-invalid={Boolean(errors.country)}
              className={`cosmic-input ${errors.country ? "!border-[#E85D4A]" : ""}`}
            >
              {COUNTRIES.map((c) => (
                <option key={c} value={c} className="bg-[#090B24]">
                  {c}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.country}</p>
            )}
          </div>
        </div>

        {/* Lat / Lng / Timezone */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="bd-lat"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Latitude (-90 to 90) <span className="text-[#E85D4A]">*</span>
            </label>
            <input
              id="bd-lat"
              type="number"
              step="0.0001"
              min={-90}
              max={90}
              value={values.latitude}
              onChange={(e) => updateField("latitude", e.target.value)}
              placeholder="e.g. 28.6139"
              aria-invalid={Boolean(errors.latitude)}
              className={`cosmic-input ${
                errors.latitude ? "!border-[#E85D4A]" : ""
              }`}
            />
            {errors.latitude && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.latitude}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="bd-lng"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Longitude (-180 to 180) <span className="text-[#E85D4A]">*</span>
            </label>
            <input
              id="bd-lng"
              type="number"
              step="0.0001"
              min={-180}
              max={180}
              value={values.longitude}
              onChange={(e) => updateField("longitude", e.target.value)}
              placeholder="e.g. 77.2090"
              aria-invalid={Boolean(errors.longitude)}
              className={`cosmic-input ${
                errors.longitude ? "!border-[#E85D4A]" : ""
              }`}
            />
            {errors.longitude && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.longitude}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="bd-tz"
              className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#F5C76A]"
            >
              Timezone <span className="text-[#E85D4A]">*</span>
            </label>
            <select
              id="bd-tz"
              value={values.timezone}
              onChange={(e) => updateField("timezone", e.target.value)}
              aria-invalid={Boolean(errors.timezone)}
              className={`cosmic-input ${
                errors.timezone ? "!border-[#E85D4A]" : ""
              }`}
            >
              {TIMEZONE_OPTIONS.map((tz) => (
                <option key={tz.value} value={tz.value} className="bg-[#090B24]">
                  {tz.label}
                </option>
              ))}
            </select>
            {errors.timezone && (
              <p className="mt-1 text-[11px] text-[#FF9C90]">{errors.timezone}</p>
            )}
          </div>
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="flex items-center gap-2 text-xs text-[#B9B4D5]">
          <Compass className="h-4 w-4 text-[#48D9E8]" />
          Computed live using sidereal Lahiri astronomical calculations.
        </p>

        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-divine-gold inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Preparing Kundli Flow...
            </>
          ) : (
            <>
              Continue to Kundli Calculation
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
