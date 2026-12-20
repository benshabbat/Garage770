import { createError } from "./error.js";

// Israeli number plates: 7 digits -> 12-345-67, 8 digits -> 123-45-678.
const PLATE_GROUPS = { 7: [2, 3, 2], 8: [3, 2, 3] };
const FORMATTED_PLATE = /^(\d{2}-\d{3}-\d{2}|\d{3}-\d{2}-\d{3})$/;

const joinGroups = (digits, groups) => {
  let start = 0;
  return groups.map((size) => digits.slice(start, (start += size))).join("-");
};

// Accepts a plate with or without dashes; throws 400 if it is not valid.
export const formatNumberPlate = (plate) => {
  const value = String(plate ?? "").trim();
  if (FORMATTED_PLATE.test(value)) return value;
  const groups = /^\d+$/.test(value) && PLATE_GROUPS[value.length];
  if (!groups) throw createError(400, "Invalid number plate");
  return joinGroups(value, groups);
};

// 0501234567 -> 050-1234567. Anything else is kept as given.
export const formatPhone = (phone) => {
  const value = String(phone ?? "").trim();
  return /^\d{10}$/.test(value) ? `${value.slice(0, 3)}-${value.slice(3)}` : value;
};
