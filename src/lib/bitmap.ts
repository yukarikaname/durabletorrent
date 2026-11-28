/**
 * Read one bit from a hex-encoded BitTorrent bitfield.
 *
 * Returns null when the bitmap is absent or malformed, so callers can fall
 * back to probing storage instead of treating a missing bitmap as "not
 * downloaded". Bit order is MSB-first, matching BitField.toHex().
 */
export function hexBitmapHasBit(hex: string | undefined | null, index: number): boolean | null {
  if (!hex || !Number.isInteger(index) || index < 0) return null;
  const byteIndex = index >> 3;
  const start = byteIndex * 2;
  if (start + 2 > hex.length) return null;
  const byte = Number.parseInt(hex.slice(start, start + 2), 16);
  if (!Number.isFinite(byte)) return null;
  return (byte & (0x80 >> (index & 7))) !== 0;
}
