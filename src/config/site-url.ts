export function getPublicSiteUrl() {
  const configuredUrl = process.env.COOKING_SITE_URL;
  const site = configuredUrl ? URL.parse(configuredUrl) : null;

  if (site?.protocol === "https:" && !site.username && !site.password) {
    return new URL("/", site);
  }
}
