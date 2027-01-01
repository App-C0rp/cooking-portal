export function getPublicMediaUrl(value: string | null | undefined) {
  if (!value) return undefined;
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password
    ? url.href
    : undefined;
}
