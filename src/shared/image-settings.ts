/** Limits shared by the settings form, the IPC boundary and the image exporter. */
export const JPEG_QUALITY_MIN = 1;
export const JPEG_QUALITY_MAX = 100;
export const JPEG_QUALITY_DEFAULT = 95;

export const IMAGE_DPI_MIN = 72;
export const IMAGE_DPI_MAX = 600;
export const IMAGE_DPI_DEFAULT = 300;

export function isValidJpegQuality(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= JPEG_QUALITY_MIN &&
    value <= JPEG_QUALITY_MAX
  );
}

export function isValidImageDpi(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= IMAGE_DPI_MIN &&
    value <= IMAGE_DPI_MAX
  );
}
