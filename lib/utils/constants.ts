export const CATEGORIES = [
  "Infrastructure",
  "Faculty",
  "Hostel",
  "Library",
  "Canteen",
  "Other"
] as const;

export const PRIORITIES = [
  { label: "Low", value: "low", color: "bg-blue-100 text-blue-800" },
  { label: "Medium", value: "medium", color: "bg-yellow-100 text-yellow-800" },
  { label: "High", value: "high", color: "bg-red-100 text-red-800" }
] as const;

export const STATUSES = [
  { label: "Pending", value: "pending", color: "bg-yellow-100 text-yellow-800", icon: "🟡" },
  { label: "Solved", value: "solved", color: "bg-green-100 text-green-800", icon: "🟢" }
] as const;
