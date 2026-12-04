export { cn } from "cn"

export function isValidEmail(email: string) {
  if (typeof email !== "string") return false;
  const trimmed = email.trim();
  // Checks: non-empty local part, single '@', domain label(s), and 2+ char TLD
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  return emailRegex.test(trimmed);
}

export function normalizePhone(input: string): string {
  if (typeof input !== "string") return "";
  return input.trim().replace(/(?!^\+)[\s().-]/g, "");
}

/**
 * Validates E.164 international format: '+' followed by 7 to 15 digits,
 * starting with a non-zero country code.
 */
export function isValidE164(phone: string): boolean {
  const cleaned = normalizePhone(phone);
  return /^\+[1-9]\d{6,14}$/.test(cleaned);
}

/**
 * Validates Nigerian mobile numbers:
 * - Local 11-digit format: 070, 080, 081, 090, 091 + 8 digits (e.g., 08012345678)
 * - International format: +234 + 10 digits without leading 0 (e.g., +2348012345678)
 */
export function isValidNigerianMobile(phone: string): boolean {
  const cleaned = normalizePhone(phone);
  return /^(?:\+234|0)(?:70|80|81|90|91)\d{8}$/.test(cleaned);
}

/**
 * Converts a valid Nigerian local number (080...) to E.164 (+23480...).
 */
export function toNigerianE164(phone: string): string | null {
  const cleaned = normalizePhone(phone);
  if (!isValidNigerianMobile(cleaned)) return null;
  return cleaned.startsWith("+234") ? cleaned : `+234${cleaned.slice(1)}`;
}

export function validateFullName(name: string): { valid: boolean; reason: string }{
  if (typeof name !== "string") {
    return { valid: false, reason: "Name must be a string." };
  }

  // Collapse internal whitespace and trim leading/trailing spaces
  const normalized = name.trim().replace(/\s+/g, " ");

  if (normalized.length < 2) {
    return { valid: false, reason: "Name must be at least 2 characters long." };
  }
 

  if (normalized.length > 120) {
    return { valid: false, reason: "Name must not exceed 120 characters." };
  }

  // Reject digits or obvious symbols/emojis
  if (/[0-9@#$%^&*_+=<>~`|\\/{}[\]]/.test(normalized)) {
    return { valid: false, reason: "Name contains invalid characters." };
  }

  // Require at least two name parts (e.g., first and last name)
  const parts = normalized.split(" ");
  if (parts.length < 2) {
    return { valid: false, reason: "Please enter both a first and last name." };
  }

  // Each part must contain at least one Unicode letter and allow hyphens/apostrophes/periods
  const partRegex = /^[\p{L}\p{M}]+(?:['’.-][\p{L}\p{M}]+)*$/u;
  const allPartsValid = parts.every((part) => partRegex.test(part));

  if (!allPartsValid) {
    return { valid: false, reason: "Each part of the name must be a valid word." };
  }

  return { valid: true, reason: "" };
}
export const handleInvalid = (e: any, message: string)  => {
    e.target.setCustomValidity(message);
  };

  export const handleInput = (e:any) => {
    e.target.setCustomValidity("");
  };