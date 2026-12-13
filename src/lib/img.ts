// Serve resized, compressed copies of storage photos instead of 2MB originals.
export function img(url: string | undefined | null, width = 800, quality = 70): string {
  if (!url) return "";
  const marker = "/storage/v1/object/public/";
  if (!url.includes(marker)) return url;
  const base = url.replace(marker, "/storage/v1/render/image/public/").split("?")[0];
  const safeWidth = Math.max(240, Math.min(2200, Math.round(width)));
  const safeQuality = Math.max(45, Math.min(85, Math.round(quality)));
  return `${base}?width=${safeWidth}&quality=${safeQuality}&resize=contain&format=webp`;
}
