import moment from "moment";
import _ from "lodash";
import { ZodError, z } from "zod";
import * as yup from "yup";
import { DTO } from "@tot/core";

/**
 * Returns the given `obj` without the `property`.
 *
 * @param {Object} obj
 * @param {String} property
 *
 * @returns {Object}
 */
type AnyObject = Record<string, any>;
type EnumValueType = string | number;
const withoutProperty = (obj: AnyObject, property: string) => {
  if (Object.keys(obj).find(k => k === property)) {
    const { [property]: unused, ...rest } = obj;
    return rest;
  } else return obj;
};

const decodeURIObject = <T extends AnyObject>(obj: T): T => {
  const result: any = {};

  Object.keys(obj).map(k => {
    result[k] = decodeURIComponent(obj[k]);
  });

  return result as T;
};

const removeObjectKeys = <T extends AnyObject>(obj: T, keysToRemove: string[]): T => {
  const newObj = {} as T;

  for (const key in obj) {
    if (!keysToRemove.includes(key)) {
      newObj[key] = obj[key];
    }
  }

  return newObj;
};

const removePartialPrefix = (str: string, prefix: string): string => {
  if (str.startsWith(prefix)) {
    return str.slice(prefix.length); // Removes 'partial_' from the beginning
  }
  return str; // Return the string unchanged if it doesn't start with 'partial_'
};

const loadJSON = (path: string) => {
  return fetch(`${path}.json`, {
    headers: { 'Cache-Control': 'no-cache' },
  }).then(res => res.json());
};

const objToArrayOfKeyAndValue = (obj?: any): Array<any> | undefined => {
  if (!obj) return undefined;
  const results: Array<any> = [];
  Object.keys(obj).map(key => {
    results.push({ [key]: obj[key] });
  });
  return results;
};

const convertArrayOfKeyAndValuesToString = (items?: Array<any>, separator: string = ';'): string | undefined => {
  if (!items || items.length <= 0) return undefined;
  const keyValueStrings = items.map(item => {
    const objKey = Object.keys(item)[0];
    return `${objKey}:${item[objKey]}`;
  });
  return keyValueStrings.join(separator);
};
const findKeyByValue = (obj: any, value: any) =>
  (Object.keys(obj) as (keyof typeof obj)[]).find(key => {
    return !Array.isArray(obj[key]) ? obj[key] === value : !!obj[key].includes(value);
  });

const ascendingSortedData = (items: Array<any>, sortField: string) =>
  items.slice().sort((a, b) => a[sortField].localeCompare(b[sortField]));

// Sort in descending order by name
const descendingSortedData = (items: Array<any>, sortField: string) =>
  items.slice().sort((a, b) => b[sortField].localeCompare(a[sortField]));

const getObjFirstKey = (obj?: object) => Object.keys(obj as object)[0] || '';

const getType = (p: any): string => {
  if (Array.isArray(p)) return 'array';
  else if (typeof p == 'string') return 'string';
  else if (p != null && typeof p == 'object') return 'object';
  else return 'other';
};

const getFileExtension = (fileName: string) => {
  const regex = /\.\w{3,4}($|\?)/;
  const matchResult = fileName.match(regex);
  return matchResult?.[0] || null;
};

const toPascalCase = (input: string): string => {
  if (input) {
    // Replace hyphens and underscores with spaces
    const stringWithSpaces = input.replace(/[-_]/g, ' ');

    // Split the string into words
    const words = stringWithSpaces.split(' ');

    // Capitalize the first letter of each word and join them
    const pascalCaseString = words.map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    return pascalCaseString;
  }
  return input;
};

const generateCode = (length: number, charsOnly = false, digitsOnly = false) => {
  let result = '';
  const characters = charsOnly
    ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    : digitsOnly
      ? '0123456789'
      : 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
};

// const getFlagByLangCode = (code: string) => {
//   switch (code) {
//     case "en-US":
//       return usFlag;
//     case "ar-EG":
//       return egFlag;
//     case "ja-JP":
//       return jpFlag;
//     case "de-DE":
//       return deFlag;
//     case "fr-FR":
//       return frFlag;
//   }
// };

/**
 * Remove all specified keys from an object, no matter how deep they are.
 * The removal is done in place, so run it on a copy if you don't want to modify the original object.
 * This function has no limit so circular objects will probably crash the browser
 *
 * @param obj The object from where you want to remove the keys
 * @param keys An array of property names (strings) to remove
 */
const removeKeysDeep = (obj: AnyObject, keys: Array<string>) => {
  let index;
  for (const prop in obj) {
    // important check that this is objects own property
    // not from prototype prop inherited
    if (obj.hasOwnProperty(prop)) {
      switch (typeof obj[prop]) {
        case 'object':
          index = keys.indexOf(prop);
          if (index > -1) {
            delete obj[prop];
          } else {
            removeKeysDeep(obj[prop], keys);
          }
          break;
        default:
          keys.forEach((k) => {
            if (k === prop) delete obj[prop];
          });
          break;
      }
    }
  }
};

const enumKeyByValue = (enumObj: AnyObject, val: string): string => {
  const indexOfS = Object.values(enumObj).indexOf(
    val as unknown as typeof enumObj
  );

  const key = Object.keys(enumObj)[indexOfS];

  return key;
};

const decodeJWT = (token: string) =>
  JSON.parse(Buffer.from(token.split(".")[1], "base64").toString());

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

const numberWithCommas = (val?: number) => {
  return (val || 0).toString().replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ",");
};

const formatCash = (n: number) => {
  if (n < 1e3) return n;
  if (n >= 1e3 && n < 1e6) return +(n / 1e3).toFixed(1) + "K";
  if (n >= 1e6 && n < 1e9) return +(n / 1e6).toFixed(1) + "M";
  if (n >= 1e9 && n < 1e12) return +(n / 1e9).toFixed(1) + "B";
  if (n >= 1e12) return +(n / 1e12).toFixed(1) + "T";
  return "";
};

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

const extractNavDataProp = (arr: any[], prop: string): string[] => {
  return _.flatMap(arr, (item) => {
    const links: string[] = [];
    if (item[prop]) {
      links.push(item[prop]);
    }
    if (item.subItems) {
      links.push(...extractNavDataProp(item.subItems, prop));
    }
    if (item.childItems) {
      links.push(...extractNavDataProp(item.childItems, prop));
    }
    return links;
  });
};

// Type guard to check if an item is an object
interface ObjectItem {
  [key: string]: any;
}
function isObject(item: any): item is ObjectItem {
  return typeof item === "object" && item !== null && !Array.isArray(item);
}

function isSubsetOfArray(
  array1: (string | number | ObjectItem | any[])[],
  array2: (string | number | ObjectItem | any[])[]
): boolean {
  return array1.some((item1) => {
    return array2.some((item2) => {
      if (isObject(item1) && isObject(item2)) {
        return _.isEqual(item1, _.pick(item2, _.keys(item1)));
      } else if (Array.isArray(item1) && Array.isArray(item2)) {
        return _.isEqual(item1, item2);
      } else {
        return item1 === item2;
      }
    });
  });
}

const unifyBy = <T extends AnyObject>(
  array: Array<{ name: string; data: Array<T> }>,
  comparablePropName: string,
  defaultValue: T,
  sort?: (data: Array<T>) => Array<T>
): Array<{ name: string; data: Array<T> }> => {
  const uniqueValuesArray = _.uniqBy(
    array.flatMap((item) =>
      item.data.map((obj: any) => ({
        ...defaultValue,
        [comparablePropName]: obj[comparablePropName],
      }))
    ),
    _.property(comparablePropName)
  );

  const result = array.map((obj) => {
    const unionObjData = _.unionWith(
      obj.data,
      uniqueValuesArray,
      (a: T, b: T): boolean => a[comparablePropName] === b[comparablePropName]
    );
    return { ...obj, data: sort ? sort(unionObjData) : unionObjData };
  });

  return result;
};

const getMonthNumberFromName = (monthName: string): number => {
  const year = new Date().getFullYear();
  return new Date(`${monthName} 1, ${year}`).getMonth() + 1;
};

const isDate = (value: any): boolean => {
  return Object.prototype.toString.call(value) === "[object Date]";
};

const cleanEmpty = (obj: any): AnyObject => {
  if (Array.isArray(obj)) {
    return obj
      .map((v) =>
        v && typeof v === "object" && !isDate(v) ? cleanEmpty(v) : v
      )
      .filter((v) => v !== null && v !== undefined) as AnyObject[];
  } else {
    return Object.entries(obj).reduce((acc, [k, v]) => {
      if (v !== null && v !== undefined && v !== "") {
        acc[k] = typeof v === "object" && !isDate(v) ? cleanEmpty(v) : v;
      }
      return acc;
    }, {} as AnyObject);
  }
};

const cleanEmptyArray = (arr: any[]): any[] => {
  return arr
    .map((v) =>
      v && typeof v === "object" && !isDate(v)
        ? Array.isArray(v)
          ? cleanEmptyArray(v)
          : cleanEmpty(v)
        : v
    )
    .filter((v) => v !== null && v !== undefined && v !== "");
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

const cleanEmptyAndZeros = (obj: any): AnyObject => {
  if (Array.isArray(obj)) {
    return obj
      .map((v) =>
        v && typeof v === "object" && !isDate(v) ? cleanEmpty(v) : v
      )
      .filter(
        (v) => v !== null && v !== undefined && v.toString() !== "0"
      ) as AnyObject[];
  } else {
    return Object.entries(obj).reduce((acc, [k, v]) => {
      if (v !== null && v !== undefined && v !== "" && v.toString() !== "0") {
        acc[k] = typeof v === "object" && !isDate(v) ? cleanEmpty(v) : v;
      }
      return acc;
    }, {} as AnyObject);
  }
};

const parseZodObj = <T extends z.Schema>(schema: T, obj: object) => {
  return schema.safeParse(obj) as
    | {
        success: true;
        data: z.infer<typeof schema>;
        error?: never;
      }
    | {
        success: false;
        error: ZodError<z.infer<typeof schema>>;
        data?: never;
      };
};

const parseZodSearchParams = <T extends z.Schema>(schema: T, obj?: object) => {
  return schema.safeParse(
    decodeURIObject<object>(obj ? (obj as object) : ({} as object))
  ) as
    | {
        success: true;
        data: z.infer<typeof schema>;
        error?: never;
      }
    | {
        success: false;
        error: ZodError<z.infer<typeof schema>>;
        data?: never;
      };
};

const sleep = (ms?: number | undefined) =>
  new Promise((r) => setTimeout(r, ms));

// Function to check array of Interface1 or Interface2
function isArrayOfType(arr: any[], typeGuard: (obj: any) => boolean): boolean {
  return arr.every(typeGuard);
}

function isIDynamicPropertyDTO(obj: any): obj is DTO.IDynamicPropertyDTO {
  return (
    typeof obj === "object" &&
    ("objectType" in obj ||
      "isArray" in obj ||
      "isDictionary" in obj ||
      "isMultilingual" in obj)
  );
}

function isICatalogDynamicPropertyDTO(
  obj: any
): obj is DTO.ICatalogDynamicPropertyDTO {
  return (
    typeof obj === "object" &&
    ("isManageable" in obj ||
      "multivalue" in obj ||
      "multilanguage" in obj ||
      "isNew" in obj)
  );
}

// const getDynamicPropertyNameAndValues = (
//   dp?: Array<DTO.IDynamicPropertyDTO | DTO.ICatalogDynamicPropertyDTO>,
//   locale: "en-US" | "ar-EG" = defaultLocale === "en" ? "en-US" : "ar-EG",
//   valuePropName: "value" | "alias" = "value"
// ): Array<{ name: string; value: string }> => {
//   if (dp && dp.length > 0) {
//     return dp.map((property) => ({
//       name:
//         property.displayNames?.find(
//           (dn) => dn.locale === locale || dn.languageCode === locale
//         )?.name ??
//         (property.displayNames ?? []).at(0)?.name ??
//         property.name,
//       value:
//         (isICatalogDynamicPropertyDTO(property) && !property.multivalue) ||
//         (isIDynamicPropertyDTO(property) && !property.isArray)
//           ? ((property.values?.find(
//               (dv) => dv.languageCode === locale || dv.locale === locale
//             ) ?? {})[valuePropName] ??
//             ((property.values ?? []).at(0) ?? {})[valuePropName] ??
//             ((property.values ?? []).at(0) ?? {}).alias ??
//             "N/A")
//           : (property.values
//               ?.filter(
//                 (dv) => dv.languageCode === locale || dv.locale === locale
//               )
//               ?.map((v) => v.value || v.alias)
//               .join(", ") ?? "N/A"),
//     }));
//   } else return [];
// };

const isValidUrl = (url: string) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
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

function areFamilyObject(childObj: any, parentObj: any): boolean;
function areFamilyObject(
  childObj: any,
  parentObj: any,
  operator: "sw" | "swi" | "eq" | "in" | "ini" = "eq"
): boolean {
  // Handle null/undefined cases
  if (!childObj || !parentObj) return false;

  if (getType(childObj) === "object" && getType(parentObj) === "object") {
    for (const key in childObj) {
      if (childObj[key] !== parentObj[key]) {
        return false;
      }
    }
  } else if (
    getType(childObj) === "string" &&
    getType(parentObj) === "string"
  ) {
    return compareValues(parentObj, childObj, operator);
  }

  return true;
}

const valueToEnum = <T extends {}>(
  enumType: T,
  val: EnumValueType
): T | undefined => {
  const enumKeys = Object.keys(enumType) as (keyof typeof enumType)[];
  const key = enumKeys.find((key) => enumType[key] === val);
  return key !== undefined ? (enumType[key] as T) : undefined;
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
        typeof obj[key] === "object" &&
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

const isFieldRequired = (field: string, validationSchema: any) => {
  const fieldSchema = validationSchema?.fields[field];
  if (!fieldSchema) return false;
  return fieldSchema.tests.some(
    (test: any) =>
      test.OPTIONS?.name === "required" || test.OPTIONS?.name === "min"
  );
};

export const getTotalFromObj = (obj: { [key: string]: any }) => {
  let total = 0;
  for (const key in obj) {
    if (typeof obj[key] === "number") total += obj[key];
  }
  return total;
};

const convertQueryParamToObject = (queryParamObject: any) => {
  const result: any = {};

  for (const [key, value] of Object.entries(queryParamObject)) {
    try {
      // Attempt to parse JSON string
      const parsedValue = JSON.parse(value as string);
      if (typeof parsedValue === "object" && parsedValue !== null) {
        result[key] = {
          key: parsedValue.key,
          value: parsedValue.value,
        };
      } else {
        result[key] = value; // Retain original value if not parsable to object
      }
    } catch (error) {
      result[key] = value; // Retain original value if parsing fails
    }
  }

  return result;
};

const convertObjectToQueryParam = (input: any) => {
  const result: Record<string, any> = {};

  // Handle array case
  if (Array.isArray(input)) {
    for (const item of input) {
      if (
        item &&
        typeof item === "object" &&
        "key" in item &&
        "value" in item
      ) {
        result[item.key] = item.value;
      } else {
        console.warn(`Item missing "key" or "value" properties:`, item);
      }
    }
    return result;
  }

  // Handle single object case
  if (
    input &&
    typeof input === "object" &&
    "key" in input &&
    "value" in input
  ) {
    return { [input.key]: input.value };
  }

  // Handle other cases (like your original function's behavior)
  for (const [key, value] of Object.entries(input)) {
    if (typeof value === "object" && value !== null) {
      if ("key" in value && "value" in value) {
        result[value.key as any] = value.value;
      } else {
        console.warn(`Missing "key" or "value" properties in object: ${key}`);
      }
    } else {
      result[key] = value;
    }
  }

  return result;
};

// Simple sanitizer with regex
const stripTags = (val: string) =>
  typeof val === "string" ? val.replace(/<[^>]*>?/gm, "").trim() : val;

// Here can use with DOMPurify
export const zSanitizedString = (schema = z.string()) =>
  z.preprocess((val) => sanitizeString(val as string), schema.trim());

export const ySanitizedString = (
  schema: yup.StringSchema = yup.string(),
  message?: string
) =>
  // This regex checks for the presence of any string resembling an HTML tag.
  // It looks for a '<' character followed by one or more non-whitespace characters,
  // then potentially attributes, and finally a '>' character.
  // This is a basic check and might not catch all edge cases of malformed HTML,
  // but it's effective for preventing common HTML injection.
  schema.matches(/^[^<>]*$/, message);

/**
 * Options for string sanitization
 */
interface SanitizeOptions {
  /** Remove leading/trailing whitespace (default: true) */
  trim?: boolean;
  /** Convert to lowercase (default: false) */
  lowercase?: boolean;
  /** Convert to uppercase (default: false) */
  uppercase?: boolean;
  /** Remove special characters (default: false) */
  removeSpecialChars?: boolean;
  /** Keep only alphanumeric characters (default: false) */
  alphanumericOnly?: boolean;
  /** Strip HTML tags (default: true) */
  removeHTML?: boolean;
  /** Replace multiple spaces with single space (default: false) */
  removeExtraSpaces?: boolean;
  /** Remove newline characters (default: false) */
  removeNewlines?: boolean;
  /** Regex pattern of allowed characters (overrides other filters) */
  allowedChars?: string;
  /** Maximum length of the string (default: null) */
  maxLength?: number | null;
  /** Character to replace invalid chars with (default: '') */
  replaceWith?: string;
}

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
  withoutProperty,
  loadJSON,
  objToArrayOfKeyAndValue,
  ascendingSortedData,
  descendingSortedData,
  getObjFirstKey,
  findKeyByValue,
  convertArrayOfKeyAndValuesToString,
  removeObjectKeys,
  getType,
  getFileExtension,
  toPascalCase,
  generateCode,
  removeKeysDeep,
  enumKeyByValue,
  decodeJWT,
  formatDate,
  numberWithCommas,
  formatCash,
  getTodayDateRanges,
  extractNavDataProp,
  isSubsetOfArray,
  unifyBy,
  getMonthNumberFromName,
  generateQueryString,
  cleanEmptyAndZeros,
  cleanEmpty,
  parseZodObj,
  parseZodSearchParams,
  sleep,
  cleanEmptyArray,
  isArrayOfType,
  isDate,
  isValidUrl,
  areFamilyObject,
  compareValues,
  valueToEnum,
  hasPropertyWithSpecificValue,
  isFieldRequired,
  removePartialPrefix,
  isIDynamicPropertyDTO,
  isICatalogDynamicPropertyDTO,
  convertQueryParamToObject,
  convertObjectToQueryParam,
  getTotalFromObj,
  sanitizeString,
  ySanitizedString,
  zSanitizedString,
};
