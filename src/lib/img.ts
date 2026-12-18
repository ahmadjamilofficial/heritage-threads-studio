/**
 * Keep public storage URLs canonical. The image-render endpoint can return
 * errors for older objects or projects without image transformations enabled.
 * Original public URLs are more dependable; responsive components may still
 * request the same asset without risking a broken transformed URL.
 */
export function img(url: string | undefined | null, _width = 800, _quality = 70): string {
  return url?.trim() ?? "";
}
