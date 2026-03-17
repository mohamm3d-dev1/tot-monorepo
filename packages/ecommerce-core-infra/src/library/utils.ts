import crypto from "crypto";
import moment from "moment";
import { z } from "zod";
import { SanitizeOptions } from "./types";

type EnumValueType = string | number;
type AnyObject = Record<string, any>;

const getType = (p: any): string => {
  if (Array.isArray(p)) return "array";
  else if (typeof p == "string") return "string";
  else if (p != null && typeof p == "object") return "object";
  else return "other";
};

const toBoolean = (input: string | number): boolean => {
  const value = input.toString();
  if (value === "1" || value === "true") {
    return true;
  } else if (value === "0" || value === "false") {
    return false;
  } else throw Error(`Invalid boolean`);
};

// Utility function to convert enum value to string or number
const enumToValue = <T extends {}>(
  enumType: T,
  value: EnumValueType
): EnumValueType | undefined => {
  const enumKeys = Object.keys(enumType) as (keyof typeof enumType)[];
  const key = enumKeys.find((key) => enumType[key] === value);
  return key !== undefined ? (enumType[key] as EnumValueType) : undefined;
};

// Utility function to convert string or number to enum value
const valueToEnum = <T extends {}>(
  enumType: T,
  val: EnumValueType
): T | undefined => {
  const enumKeys = Object.keys(enumType) as (keyof typeof enumType)[];
  const key = enumKeys.find((key) => enumType[key] === val);
  return key !== undefined ? (enumType[key] as T) : undefined;
};

const cleanEmpty = (obj: any): AnyObject => {
  if (Array.isArray(obj)) {
    return obj
      .map((v) => (v && typeof v === "object" ? cleanEmpty(v) : v))
      .filter((v) => v !== null && v !== undefined) as AnyObject[];
  } else {
    return Object.entries(obj).reduce((acc, [k, v]) => {
      if (v !== null && v !== undefined && v !== "") {
        acc[k] = typeof v === "object" ? cleanEmpty(v) : v;
      }
      return acc;
    }, {} as AnyObject);
  }
};
const cleanEmptyArray = (arr: any[]): any[] => {
  return arr
    .map((v) =>
      v && typeof v === "object"
        ? Array.isArray(v)
          ? cleanEmptyArray(v)
          : cleanEmpty(v)
        : v
    )
    .filter((v) => v !== null && v !== undefined && v !== "");
};
const cleanEmptyAndZeros = (obj: any): AnyObject => {
  if (Array.isArray(obj)) {
    return obj
      .map((v) => (v && typeof v === "object" ? cleanEmpty(v) : v))
      .filter(
        (v) => v !== null && v !== undefined && v.toString() !== "0"
      ) as AnyObject[];
  } else {
    return Object.entries(obj).reduce((acc, [k, v]) => {
      if (v !== null && v !== undefined && v !== "" && v.toString() !== "0") {
        acc[k] = typeof v === "object" ? cleanEmpty(v) : v;
      }
      return acc;
    }, {} as AnyObject);
  }
};

const generateQueryString = (
  params: AnyObject,
  checkNullish: boolean = true
): string => {
  const queryString = Object.keys(params)
    .map((key) => {
      const value = params[key];

      const checkIfArray = (value: any, key: string) => {
        if (Array.isArray(value)) return `${key}=${value.join(",")}`;
        else return `${key}=${value.toString()}`;
      };

      if (checkNullish) {
        if (value !== null && value !== undefined && value.toString() !== "") {
          return checkIfArray(value, key);
        }
        return "";
      } else return checkIfArray(value, key);
    })
    .filter((param) => (checkNullish ? param !== "" : true))
    .join("&");

  return queryString ? `?${queryString}` : "";
};

const compareValues = (
  source: any,
  target: any,
  operator: "sw" | "swi" | "eq" | "in" | "ini"
) => {
  switch (operator) {
    case "sw": // Start With case sensitive
      return source?.startsWith(target);
    case "swi": // Start With case insensitive
      return source?.toLowerCase().startsWith(target?.toLowerCase());
    case "eq": // Equal To
      return source === target;
    case "in": // Includes case sensitive
      return source.toString().includes(target.toString());
    case "ini": // Includes case insensitive
      return source
        .toString()
        .toLowerCase()
        .includes(target.toString().toLowerCase());
    default:
      return false;
  }
};

function hasPropertyWithSpecificValue(
  obj: any,
  targetProp: string,
  targetValue: any
): boolean;
function hasPropertyWithSpecificValue(
  obj: any,
  targetProp: string,
  targetValue: any,
  operator: "sw" | "swi" | "eq" | "in" | "ini"
): boolean;
function hasPropertyWithSpecificValue(
  obj: AnyObject,
  targetProp: string,
  targetValue: any,
  operator: "sw" | "swi" | "eq" | "in" | "ini" = "eq"
): boolean {
  // console.log({ obj: obj, targetProp, targetValue, operator });
  // Check if the object is null or undefined
  if (obj === null || typeof obj !== "object") {
    return false;
  }

  if (
    obj.hasOwnProperty(targetProp) &&
    compareValues(obj[targetProp], targetValue, operator)
  ) {
    return true;
  }

  // If the object is an array, recursively search each element
  if (Array.isArray(obj)) {
    for (const item of obj) {
      if (
        hasPropertyWithSpecificValue(item, targetProp, targetValue, operator)
      ) {
        return true;
      }
    }
  } else {
    // If the object is not an array, recursively search its properties
    for (const key in obj) {
      if (
        obj.hasOwnProperty(key) &&
        (typeof obj[key] === "object" || Array.isArray(obj[key])) &&
        hasPropertyWithSpecificValue(
          obj[key],
          targetProp,
          targetValue,
          operator
        )
      ) {
        return true;
      }
    }
  }

  // Property with the specific value not found in the object
  return false;
}

function getTodayDateRanges(format: string = "YYYY-MM-DD"): {
  today: { start: string; end: string };
  lastWeek: { start: string; end: string };
  thisWeek: { start: string; end: string };
  thisMonth: { start: string; end: string };
  thisYear: { start: string; end: string };
} {
  const today = moment().format(format);
  const thisWeekStart = moment().startOf("isoWeek").format(format);
  const thisWeekEnd = moment().endOf("isoWeek").format(format);
  const thisMonthStart = moment().startOf("month").format(format);
  const thisMonthEnd = moment().endOf("month").format(format);
  const thisYearStart = moment().startOf("year").format(format);
  const thisYearEnd = moment().endOf("year").format(format);
  const lastWeek = moment().subtract(6, "days").startOf("day").format(format);

  return {
    today: { start: today, end: today },
    lastWeek: { start: lastWeek, end: today },
    thisWeek: { start: thisWeekStart, end: thisWeekEnd },
    thisMonth: { start: thisMonthStart, end: thisMonthEnd },
    thisYear: { start: thisYearStart, end: thisYearEnd },
  };
}

const isValidBirthDate = (
  day: string,
  month: string,
  year: string
): Date | undefined => {
  const parsedDay = parseInt(day, 10);
  const parsedMonth = parseInt(month, 10);
  const parsedYear = parseInt(year, 10);

  // Validate day, month, and year values
  if (
    isNaN(parsedDay) ||
    isNaN(parsedMonth) ||
    isNaN(parsedYear) ||
    parsedDay < 1 ||
    parsedDay > 31 ||
    parsedMonth < 1 ||
    parsedMonth > 12 ||
    parsedYear < 1800 ||
    parsedYear > new Date().getFullYear()
  ) {
    return undefined; // Invalid birthDate
  }

  // Validate day based on the month
  const maxDaysInMonth = new Date(parsedYear, parsedMonth, 0).getDate();
  if (parsedDay > maxDaysInMonth) {
    return undefined; // Invalid day for the given month
  }

  // Create a Date object
  const birthDate = new Date(parsedYear, parsedMonth - 1, parsedDay); // Month is zero-based

  return birthDate;
};

const createHash = (
  data: { [k: string]: any },
  separator: string,
  secret: string,
  algorithm = "sha512"
): string => {
  return crypto
    .createHash(algorithm)
    .update(`${JSON.stringify(data)}${separator}${secret}`)
    .digest("hex");
};

const createEncodedHash = (
  data: { [k: string]: any },
  separator: string,
  secret: string,
  algorithm = "sha512"
): string => {
  const hash = createHash(data, separator, secret, algorithm);
  return encodeURIComponent(hash);
};

const isValidEncodedHash = (
  data: { [k: string]: any },
  separator: string,
  secret: string,
  hash: string,
  algorithm = "sha512"
): boolean => {
  const _newHash = createEncodedHash(data, separator, secret, algorithm);
  return _newHash === hash;
};

const formatDate = (
  date?: string,
  fromNow?: true,
  time?: "12" | "24",
  format?: string
): string => {
  if (!isNaN(new Date(date || "").getTime())) {
    let newDate = "";
    if (format) newDate = moment(date).format(format);
    else if (fromNow) newDate = moment(date).fromNow(true);
    else if (time) {
      switch (time) {
        case "12":
          newDate = moment(date).format("DD MMM YYYY h:mm A");
          break;
        default:
          newDate = moment(date).format("DD MMM YYYY HH:mm:ss");
          break;
      }
    } else newDate = new Date(date!).toLocaleDateString("en-EG");
    return newDate;
  }
  return date || "";
};

const calculateAverageRating = (
  rateValues: (number | null | undefined)[],
  maxStars: number,
  decimalPlaces: number = 0
): { average: number; count: number } => {
  // Filter out undefined and null values
  const validRates = rateValues.filter(
    (rate) => rate !== null && rate !== undefined
  ) as number[];

  // Calculate sum of valid rates
  const sum = validRates.reduce((acc, curr) => acc + curr, 0);

  // Calculate average rating
  const average = validRates.length > 0 ? sum / validRates.length : 0;

  // Round the average rating to the nearest whole number or to the specified number of decimal places
  const roundedAverage =
    decimalPlaces > 0
      ? parseFloat(average.toFixed(decimalPlaces))
      : Math.round(average);

  // Return the rounded average rating and count of valid ratings
  return {
    average: roundedAverage > maxStars ? maxStars : roundedAverage,
    count: validRates.length,
  };
};

const convertArabicToEnglish = (str: string): string => {
  const arabicToEnglishMap: { [key: string]: string } = {
    "٠": "0",
    "١": "1",
    "٢": "2",
    "٣": "3",
    "٤": "4",
    "٥": "5",
    "٦": "6",
    "٧": "7",
    "٨": "8",
    "٩": "9",
  };

  return str
    ? str
        .split("")
        .map((char) => arabicToEnglishMap[char] || char)
        .join("")
    : str;
};

const addressFormatter = (
  mode: "format" | "extract",
  address:
    | string
    | { address: string; building: string; floor: string; flat: string }
):
  | string
  | {
      formattedAddress: string;
      address: string;
      building: string;
      floor: string;
      flat: string;
    } => {
  if (mode === "format" && typeof address === "object") {
    return [
      address.address,
      `building:${address.building}`,
      `floor:${address.floor}`,
      `apt:${address.flat}`,
    ].join(",");
  } else if (mode === "extract" && typeof address === "string") {
    const _addressHouseDetails = address
      .replace(/building:|floor:|apt:/g, "")
      .split(",");
    return {
      formattedAddress: address,
      address: _addressHouseDetails?.at(0) ?? "",
      building: _addressHouseDetails?.at(1) ?? "",
      floor: _addressHouseDetails?.at(2) ?? "",
      flat: _addressHouseDetails?.at(3) ?? "",
    };
  }
  return "";
};

const isFieldRequired = (field: string, validationSchema: any) => {
  const fieldSchema = validationSchema?.fields[field];
  if (!fieldSchema) return false;
  return fieldSchema.tests.some(
    (test: any) =>
      test.OPTIONS?.name === "required" || test.OPTIONS?.name === "min"
  );
};

const getMenuNameObject = (name: string, storeId: string) => {
  const newName = name.split("_");
  const [menuType, store, ...rest] = newName;
  return { name: rest.join("_"), storeId: storeId || store, menuType };
};

const removePartialPrefix = (str: string, prefix: string): string => {
  if (str.startsWith(prefix)) {
    return str.slice(prefix.length); // Removes 'partial_' from the beginning
  }
  return str; // Return the string unchanged if it doesn't start with 'partial_'
};

// Simple sanitizer with regex
const stripTags = (val: string) =>
  typeof val === "string" ? val.replace(/<[^>]*>?/gm, "").trim() : val;

// Here can use with DOMPurify
export const zSanitizedString = (schema = z.string()) =>
  z.preprocess((val) => sanitizeString(val as string), schema.trim());

/**
 * Sanitizes a string based on the provided options
 * @param str - The string to sanitize
 * @param options - Sanitization options
 * @returns Sanitized string
 */
export function sanitizeString(
  str: string,
  options: SanitizeOptions = {}
): string {
  // Default options
  const defaults: Required<SanitizeOptions> = {
    trim: true,
    lowercase: false,
    uppercase: false,
    removeSpecialChars: false,
    alphanumericOnly: false,
    removeHTML: true,
    removeExtraSpaces: false,
    removeNewlines: false,
    allowedChars: "",
    maxLength: null,
    replaceWith: "",
  };

  const opts = { ...defaults, ...options };

  // Return empty string if input is not a string
  if (typeof str !== "string") {
    return "";
  }

  let sanitized: string = str;

  // Remove HTML tags
  if (opts.removeHTML) {
    sanitized = stripTags(sanitized);
  }

  // Trim whitespace
  if (opts.trim) {
    sanitized = sanitized.trim();
  }

  // Remove newlines
  if (opts.removeNewlines) {
    sanitized = sanitized.replace(/[\r\n]+/g, " ");
  }

  // Remove extra spaces
  if (opts.removeExtraSpaces) {
    sanitized = sanitized.replace(/\s+/g, " ");
  }

  // Custom allowed characters (overrides other filters)
  if (opts.allowedChars) {
    const regex = new RegExp(`[^${opts.allowedChars}]`, "g");
    sanitized = sanitized.replace(regex, opts.replaceWith);
  } else {
    // Alphanumeric only
    if (opts.alphanumericOnly) {
      sanitized = sanitized.replace(/[^a-zA-Z0-9]/g, opts.replaceWith);
    }
    // Remove special characters (keeps letters, numbers, and spaces)
    else if (opts.removeSpecialChars) {
      sanitized = sanitized.replace(/[^a-zA-Z0-9\s]/g, opts.replaceWith);
    }
  }

  // Case conversion
  if (opts.lowercase) {
    sanitized = sanitized.toLowerCase();
  } else if (opts.uppercase) {
    sanitized = sanitized.toUpperCase();
  }

  // Max length
  if (opts.maxLength && sanitized.length > opts.maxLength) {
    sanitized = sanitized.substring(0, opts.maxLength);
  }

  return sanitized;
}

export const Utils = {
  toBoolean,
  getType,
  enumToValue,
  valueToEnum,
  cleanEmpty,
  generateQueryString,
  cleanEmptyAndZeros,
  hasPropertyWithSpecificValue,
  isValidBirthDate,
  createHash,
  isValidEncodedHash,
  createEncodedHash,
  formatDate,
  compareValues,
  calculateAverageRating,
  convertArabicToEnglish,
  addressFormatter,
  getTodayDateRanges,
  cleanEmptyArray,
  isFieldRequired,
  getMenuNameObject,
  removePartialPrefix,
};
