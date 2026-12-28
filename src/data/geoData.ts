export interface GeoCity {
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export const LOCAL_CITIES: GeoCity[] = [
  { city: "New Delhi", state: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209, timezone: "Asia/Kolkata" },
  { city: "Mumbai", state: "Maharashtra", country: "India", latitude: 19.076, longitude: 72.8777, timezone: "Asia/Kolkata" },
  { city: "Varanasi", state: "Uttar Pradesh", country: "India", latitude: 25.3176, longitude: 82.9739, timezone: "Asia/Kolkata" },
  { city: "Ujjain", state: "Madhya Pradesh", country: "India", latitude: 23.1765, longitude: 75.7885, timezone: "Asia/Kolkata" },
  { city: "Bengaluru", state: "Karnataka", country: "India", latitude: 12.9716, longitude: 77.5946, timezone: "Asia/Kolkata" },
  { city: "Kolkata", state: "West Bengal", country: "India", latitude: 22.5726, longitude: 88.3639, timezone: "Asia/Kolkata" },
  { city: "Chennai", state: "Tamil Nadu", country: "India", latitude: 13.0827, longitude: 80.2707, timezone: "Asia/Kolkata" },
  { city: "Hyderabad", state: "Telangana", country: "India", latitude: 17.385, longitude: 78.4867, timezone: "Asia/Kolkata" },
  { city: "Jaipur", state: "Rajasthan", country: "India", latitude: 26.9124, longitude: 75.7873, timezone: "Asia/Kolkata" },
  { city: "Ahmedabad", state: "Gujarat", country: "India", latitude: 23.0225, longitude: 72.5714, timezone: "Asia/Kolkata" },
  { city: "Pune", state: "Maharashtra", country: "India", latitude: 18.5204, longitude: 73.8567, timezone: "Asia/Kolkata" },
  { city: "Lucknow", state: "Uttar Pradesh", country: "India", latitude: 26.8467, longitude: 80.9462, timezone: "Asia/Kolkata" },
  { city: "Prayagraj", state: "Uttar Pradesh", country: "India", latitude: 25.4358, longitude: 81.8463, timezone: "Asia/Kolkata" },
  { city: "Haridwar", state: "Uttarakhand", country: "India", latitude: 29.9457, longitude: 78.1642, timezone: "Asia/Kolkata" },
  { city: "Rishikesh", state: "Uttarakhand", country: "India", latitude: 30.0869, longitude: 78.2676, timezone: "Asia/Kolkata" },
  { city: "Mathura", state: "Uttar Pradesh", country: "India", latitude: 27.4924, longitude: 77.6737, timezone: "Asia/Kolkata" },
  { city: "Patna", state: "Bihar", country: "India", latitude: 25.5941, longitude: 85.1376, timezone: "Asia/Kolkata" },
  { city: "Bhopal", state: "Madhya Pradesh", country: "India", latitude: 23.2599, longitude: 77.4126, timezone: "Asia/Kolkata" },
  { city: "Indore", state: "Madhya Pradesh", country: "India", latitude: 22.7196, longitude: 75.8577, timezone: "Asia/Kolkata" },
  { city: "Chandigarh", state: "Chandigarh", country: "India", latitude: 30.7333, longitude: 76.7794, timezone: "Asia/Kolkata" },
  { city: "Amritsar", state: "Punjab", country: "India", latitude: 31.634, longitude: 74.8723, timezone: "Asia/Kolkata" },
  { city: "Surat", state: "Gujarat", country: "India", latitude: 21.1702, longitude: 72.8311, timezone: "Asia/Kolkata" },
  { city: "Nagpur", state: "Maharashtra", country: "India", latitude: 21.1458, longitude: 79.0882, timezone: "Asia/Kolkata" },
  { city: "Kochi", state: "Kerala", country: "India", latitude: 9.9312, longitude: 76.2673, timezone: "Asia/Kolkata" },
  { city: "Guwahati", state: "Assam", country: "India", latitude: 26.1445, longitude: 91.7362, timezone: "Asia/Kolkata" },
  { city: "Bhubaneswar", state: "Odisha", country: "India", latitude: 20.2961, longitude: 85.8245, timezone: "Asia/Kolkata" },
  { city: "Dehradun", state: "Uttarakhand", country: "India", latitude: 30.3165, longitude: 78.0322, timezone: "Asia/Kolkata" },
  { city: "Agra", state: "Uttar Pradesh", country: "India", latitude: 27.1767, longitude: 78.0081, timezone: "Asia/Kolkata" },
  { city: "Kathmandu", state: "Bagmati", country: "Nepal", latitude: 27.7172, longitude: 85.324, timezone: "Asia/Kathmandu" },
  { city: "London", state: "England", country: "United Kingdom", latitude: 51.5072, longitude: -0.1276, timezone: "Europe/London" },
  { city: "New York", state: "New York", country: "United States", latitude: 40.7128, longitude: -74.006, timezone: "America/New_York" },
  { city: "San Francisco", state: "California", country: "United States", latitude: 37.7749, longitude: -122.4194, timezone: "America/Los_Angeles" },
  { city: "Toronto", state: "Ontario", country: "Canada", latitude: 43.6532, longitude: -79.3832, timezone: "America/Toronto" },
  { city: "Dubai", state: "Dubai", country: "United Arab Emirates", latitude: 25.2048, longitude: 55.2708, timezone: "Asia/Dubai" },
  { city: "Singapore", state: "Central", country: "Singapore", latitude: 1.3521, longitude: 103.8198, timezone: "Asia/Singapore" },
  { city: "Sydney", state: "New South Wales", country: "Australia", latitude: -33.8688, longitude: 151.2093, timezone: "Australia/Sydney" },
];

export const COUNTRIES = [
  "India",
  "Nepal",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "United Arab Emirates",
  "Singapore",
  "Other",
];

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Tamil Nadu",
  "Telangana",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

export const TIMEZONE_OPTIONS = [
  { value: "Asia/Kolkata", label: "IST — India Standard Time (UTC+05:30)" },
  { value: "Asia/Kathmandu", label: "NPT — Nepal Time (UTC+05:45)" },
  { value: "UTC", label: "UTC — Coordinated Universal Time (UTC+00:00)" },
  { value: "Europe/London", label: "GMT/BST — London (UTC+00:00/+01:00)" },
  { value: "America/New_York", label: "EST/EDT — New York (UTC-05:00/-04:00)" },
  { value: "America/Chicago", label: "CST/CDT — Chicago (UTC-06:00/-05:00)" },
  { value: "America/Los_Angeles", label: "PST/PDT — Los Angeles (UTC-08:00/-07:00)" },
  { value: "America/Toronto", label: "EST/EDT — Toronto (UTC-05:00/-04:00)" },
  { value: "Asia/Dubai", label: "GST — Dubai (UTC+04:00)" },
  { value: "Asia/Singapore", label: "SGT — Singapore (UTC+08:00)" },
  { value: "Australia/Sydney", label: "AEST/AEDT — Sydney (UTC+10:00/+11:00)" },
];
