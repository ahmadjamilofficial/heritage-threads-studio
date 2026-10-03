// Serve resized, compressed copies of storage photos instead of 2MB originals.
export function img(url: string | undefined | null, width = 800, quality = 70): string {
  if (!url) return "";
  const marker = "/storage/v1/object/public/";
  if (!url.includes(marker)) return url;
  const base = url.replace(marker, "/storage/v1/render/image/public/").split("?")[0];
  return `${base}?width=${width}&quality=${quality}&resize=contain`;
}
