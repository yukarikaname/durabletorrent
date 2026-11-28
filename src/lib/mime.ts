/**
 * Small MIME table for inline preview. It is intentionally conservative:
 * the browser is allowed to try, and the UI always offers a raw stream link
 * as a fallback for codecs it cannot decode.
 */
const MIME_BY_EXTENSION: Record<string, string> = {
  mp4: "video/mp4",
  m4v: "video/mp4",
  webm: "video/webm",
  ogv: "video/ogg",
  mov: "video/quicktime",
  mkv: "video/x-matroska",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  aac: "audio/aac",
  ogg: "audio/ogg",
  oga: "audio/ogg",
  opus: "audio/ogg",
  wav: "audio/wav",
  flac: "audio/flac",
};

export function mimeForPath(path: string): string | null {
  const clean = path.split("?")[0] ?? path;
  const dot = clean.lastIndexOf(".");
  if (dot < 0) return null;
  const extension = clean.slice(dot + 1).toLowerCase();
  return MIME_BY_EXTENSION[extension] ?? null;
}

export function isMediaMime(mime: string | null | undefined): boolean {
  return Boolean(mime && (mime.startsWith("video/") || mime.startsWith("audio/")));
}

export function baseName(path: string): string {
  const parts = path.split("/");
  return parts[parts.length - 1] || path;
}
