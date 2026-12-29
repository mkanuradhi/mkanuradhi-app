import { LANG_SI } from "@/constants/common-vars";
import { DatePrecision } from "@/enums/common-enums";
import { ApiError } from "@/errors/api-error";
import { DEFAULT_LOCALE, Locale, LocalizedString } from "@/types/locale.types";
import { compile } from 'html-to-text';

const SI_MONTHS = [
  'ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි',
  'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්',
];

const SI_SHORT_MONTHS = [
  'ජන', 'පෙබ', 'මාර්', 'අප්‍රේ', 'මැයි', 'ජූනි',
  'ජූලි', 'අගෝ', 'සැප්', 'ඔක්', 'නොවැ', 'දෙසැ',
];

export const truncateText = (text: string, maxLength: number = 100, appendEllipsis: boolean = true): string => {
  if (!text || text.length <= maxLength) return text;

  // leave room for the ellipsis
  const limit = appendEllipsis ? maxLength - 1 : maxLength;

  // look one character further, so a word ending exactly at the limit is kept
  const lastSpace = text.slice(0, limit + 1).lastIndexOf(' ');

  const result = text
    .slice(0, lastSpace > 0 ? lastSpace : limit)
    .replace(/[\s,;:.\-–—]+$/, '');

  return appendEllipsis ? `${result}…` : result;
};

export const getFormattedDate = (locale: string, dateTime: Date) => {
  if (!dateTime) return "";

  const date = dateTime instanceof Date ? dateTime : new Date(dateTime);
  if (isNaN(date.getTime())) return "";

  if (locale === LANG_SI) {
    return `${date.getFullYear()} ${SI_MONTHS[date.getMonth()]} ${date.getDate()}`;
  }
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(dateTime));
}

export const getFormattedTime = (locale: string, dateTime: Date) => {
  return new Intl.DateTimeFormat(locale, {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: true,
  }).format(new Date(dateTime));
}

export const getFormattedDateTime = (locale: string, dateTime: Date): string => {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: true,
  }).format(new Date(dateTime));
}

export const capitalizeLang = (str: string): string => str.charAt(0).toUpperCase() + str.slice(1);

export const buildHeaders = (token?: string, extraHeaders?: Record<string, string>) => ({
  headers: {
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(extraHeaders ?? {}),
  },
});

export const getCssVar = (name: string): string => {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export const toInitials = (text: string, withDots: boolean = true): string => {
  if (!text) return '';

  const normalized = String(text).normalize('NFC').trim();

  if (normalized === '') return '';

  const words = normalized.split(/\s+/);

  const initialsArray = words
    .map(word => word.charAt(0).toUpperCase())
    .filter(Boolean);

  if (initialsArray.length === 0) return '';

  if (withDots) {
    return `${initialsArray.join('.')}.`;
  } else {
    return initialsArray.join('');
  }
};

export const formatChartTickLabel = (label: string, format: 'truncate' | 'initials' | 'full', maxLen: number): string => {
  if (label.length <= maxLen || format === 'full') return label;

  if (format === 'truncate') {
    return `${label.slice(0, maxLen)}…`;
  }

  if (format === 'initials') {
    return label
      .split(/\s+/)
      .map(word => word.charAt(0).toUpperCase())
      .join('');
  }

  return label;
};

export const getTextColor = (text: string, theme: 'light' | 'dark' = 'light'): string => {
  const hash = text.split('').reduce((acc, char) => 
    char.charCodeAt(0) + ((acc << 5) - acc), 0
  );
  
  const hue = Math.abs(hash) % 360;
  const saturation = 65 + (Math.abs(hash) % 10);
  const lightness = theme === 'dark' 
    ? 35 + (Math.abs(hash) % 10)  // Dark mode: 35-45%
    : 50 + (Math.abs(hash) % 10); // Light mode: 50-60%
  
  return hslToHex(hue, saturation, lightness);
}

export const getGradientColor = (
  text: string,
  variant: 'light' | 'dark' | 'analogous' = 'light',
  theme: 'light' | 'dark' = 'light'
): string => {
  const hash = text.split('').reduce((acc, char) => 
    char.charCodeAt(0) + ((acc << 5) - acc), 0
  );
  
  let hue = Math.abs(hash) % 360;
  let saturation = 65 + (Math.abs(hash) % 10);
  let lightness = theme === 'dark'
    ? 35 + (Math.abs(hash) % 10)
    : 50 + (Math.abs(hash) % 10);
  
  // Adjust based on variant
  switch (variant) {
    case 'light':
      lightness = Math.min(lightness + 15, theme === 'dark' ? 60 : 85);
      break;
    case 'dark':
      lightness = Math.max(lightness - 15, theme === 'dark' ? 20 : 25);
      break;
    case 'analogous':
      hue = (hue + 30) % 360;
      break;
  }
  
  return hslToHex(hue, saturation, lightness);
}

export const getGradientColors = (
  text: string,
  variant: 'light' | 'dark' | 'analogous' = 'light',
  theme: 'light' | 'dark' = 'light'
): [string, string] => {
  return [getTextColor(text, theme), getGradientColor(text, variant, theme)];
};

const hslToHex = (h: number, s: number, l: number): string => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  
  const [r, g, b] = [f(0), f(8), f(4)];
  const toHex = (n: number) => Math.round(n * 255).toString(16).padStart(2, '0');
  
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export const getContrastTextColor = (backgroundColor: string): string => {
  // Remove # if present
  const hex = backgroundColor.replace('#', '');
  
  // Convert hex to RGB
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Calculate relative luminance (WCAG formula)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  
  // Return black for light backgrounds, white for dark backgrounds
  return luminance > 0.5 ? '#000000' : '#FFFFFF';
};

export const handleFetchResponse = async (response: Response, context?: string) => {
  if (!response.ok) {
    let errorMessage = 'An unexpected error occurred';
    let errorData;
    
    try {
      errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      errorMessage = response.statusText || errorMessage;
    }
    
    if (context) {
      errorMessage = `${context}: ${errorMessage}`;
    }
    
    throw new ApiError(errorMessage, response.status, errorData);
  }
  
  return response.json();
};

export const localizeField = (field: LocalizedString | undefined, locale: Locale): string => {
  if (!field) return "";
  return field[locale] ?? field[DEFAULT_LOCALE] ?? Object.values(field).find(v => !!v) ?? '';
};

type DateInput = Date | string; // string = ISO date from the API

/** One date, shown only as precisely as it is known: 2025 | Nov 2025 | 23 Oct 2025 */
export function formatPartialDate(
  value: DateInput,
  precision: DatePrecision,
  locale: string,
): string {
  const date = value instanceof Date ? value : new Date(value);
  if (isNaN(date.getTime())) return '';

  if (locale === LANG_SI) {
    const year = date.getUTCFullYear();
    if (precision === 'year') return `${year}`;

    const month = SI_SHORT_MONTHS[date.getUTCMonth()];
    if (precision === 'month') return `${year} ${month}`;

    return `${year} ${month} ${date.getUTCDate()}`;
  }

  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC', // dates are stored as UTC
    year: 'numeric',
    ...(precision !== 'year' && { month: 'short' }),
    ...(precision === 'day' && { day: 'numeric' }),
  }).format(date);
}

interface DateRangeOptions {
  start: DateInput;
  end?: DateInput | null;
  precision: DatePrecision;
  locale: string;
  ongoing?: boolean;          // true -> the end shows presentLabel
  presentLabel?: string;      // translated "Present"; only used when ongoing
  separator?: string;         // default ' — '
}

/** A date range: "2013 — 2018", "Nov 2018 — Present", or a single date when there is no end */
export function formatDateRange({
  start, end, precision, locale, ongoing = false, presentLabel = 'Present', separator = ' — ',
}: DateRangeOptions): string {
  const startText = formatPartialDate(start, precision, locale);
  if (ongoing) return `${startText}${separator}${presentLabel}`;
  if (!end) return startText;
  const endText = formatPartialDate(end, precision, locale);
  return endText === startText ? startText : `${startText}${separator}${endText}`;   // 2025 → 2025 shows once
}

// "2025" | "2018-11" | "2025-10-23"  ->  date + precision, or undefined if invalid
export const parsePartialDate = (input?: string | null) => {
  if (!input) return undefined;
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(input);
  if (!m) return undefined;

  const y = Number(m[1]);
  const mo = m[2] ? Number(m[2]) : 1;
  const d = m[3] ? Number(m[3]) : 1;

  const date = new Date(Date.UTC(y, mo - 1, d));
  // rejects impossible dates such as 2025-02-31
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) {
    return undefined;
  }
  return { date, precision: m[3] ? 'day' : m[2] ? 'month' : 'year' };
};

/** ISO string or Date from the API -> "2018" | "2018-11" | "2018-11-23" (always UTC, same format the backend accepts) */
export function toPartialDateString(
  value: Date | string | null | undefined,
  precision: DatePrecision
): string {
  if (!value) return '';
  const iso = new Date(value).toISOString();
  return iso.slice(0, precision === 'year' ? 4 : precision === 'month' ? 7 : 10);
}

/** Keeps what the user typed when the precision changes: trims it or pads it with "-01" */
export function changeDatePrecision(value: string, precision: DatePrecision): string {
  if (!value) return '';
  const [y, m = '01', d = '01'] = value.split('-');
  return precision === 'year' ? y : precision === 'month' ? `${y}-${m}` : `${y}-${m}-${d}`;
}

const toText = compile({
  wordwrap: false,
  selectors: [
    { selector: 'a', options: { ignoreHref: true } },
    { selector: 'img', format: 'skip' },
    { selector: 'hr', format: 'skip' },
    { selector: 'ul', options: { itemPrefix: '' } },
    ...['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].map((selector) => ({
      selector,
      options: { uppercase: false },
    })),
  ],
});

export function htmlToPlainText(html?: string | null): string {
  if (!html) return '';
  try {
    return toText(html).replace(/\s+/g, ' ').trim();
  } catch (error) {
    console.error('HTML to text conversion failed', error);
    return '';
  }
}
