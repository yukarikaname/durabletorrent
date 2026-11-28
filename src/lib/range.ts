export interface ByteRange {
  start: number;
  end: number;
  length: number;
}

export interface ParsedByteRange {
  range: ByteRange | null;
  invalid: boolean;
}

/**
 * Parse a single HTTP byte range. Multi-range requests are treated as invalid
 * because R2 returns one range per GET and media players ask for one range at a
 * time in practice.
 */
export function parseByteRange(header: string | null, size: number): ParsedByteRange {
  if (!header) return { range: null, invalid: false };
  if (!Number.isSafeInteger(size) || size <= 0) return { range: null, invalid: true };

  const value = header.trim();
  const match = /^bytes=(\d*)-(\d*)$/.exec(value);
  if (!match) return { range: null, invalid: true };

  const startText = match[1] ?? "";
  const endText = match[2] ?? "";
  if (startText === "" && endText === "") return { range: null, invalid: true };

  if (startText === "") {
    // Suffix range: the last N bytes.
    const suffix = Number.parseInt(endText, 10);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return { range: null, invalid: true };
    const length = Math.min(suffix, size);
    return {
      range: { start: size - length, end: size - 1, length },
      invalid: false,
    };
  }

  const start = Number.parseInt(startText, 10);
  if (!Number.isSafeInteger(start) || start < 0 || start >= size) {
    return { range: null, invalid: true };
  }

  const requestedEnd = endText === "" ? size - 1 : Number.parseInt(endText, 10);
  if (!Number.isSafeInteger(requestedEnd) || requestedEnd < start) {
    return { range: null, invalid: true };
  }
  const end = Math.min(requestedEnd, size - 1);
  return {
    range: { start, end, length: end - start + 1 },
    invalid: false,
  };
}
