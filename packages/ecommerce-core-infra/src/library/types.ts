export type DefaultTemplateString = {
  default: string;
  template: string;
};
export type AbsoluteTemplateString = {
  absolute: string;
  template: string | null;
};
export type AbsoluteString = {
  absolute: string;
};
export type TemplateString =
  | DefaultTemplateString
  | AbsoluteTemplateString
  | AbsoluteString;
type RobotsInfo = {
  index?: boolean;
  follow?: boolean;
  noarchive?: boolean;
  nosnippet?: boolean;
  noimageindex?: boolean;
  nocache?: boolean;
  notranslate?: boolean;
  indexifembedded?: boolean;
  nositelinkssearchbox?: boolean;
  unavailable_after?: string;
  "max-video-preview"?: number | string;
  "max-image-preview"?: "none" | "standard" | "large";
  "max-snippet"?: number;
};
export type FormatDetection = {
  telephone?: boolean;
  date?: boolean;
  address?: boolean;
  email?: boolean;
  url?: boolean;
};
export enum OGTypes {
  Website = "website",
  Article = "article",
  Book = "book",
  Profile = "profile",
  MusicSong = "music.song",
  MusicAlbum = "music.album",
  MusicPlaylist = "music.playlist",
  RadioStation = "music.radio_station",
  VideoMovie = "video.movie",
  VideoEpisode = "video.episode",
  VideoTVShow = "video.tv_show",
  VideoOther = "video.other",
}

/**
 * Options for string sanitization
 */
export interface SanitizeOptions {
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
