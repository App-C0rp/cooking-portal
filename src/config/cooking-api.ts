export function getCookingApiBase(configuredBase: string | undefined) {
  if (!configuredBase) return null;

  const base = URL.parse(configuredBase);
  if (
    !base ||
    !["https:", "http:"].includes(base.protocol) ||
    base.username ||
    base.password ||
    base.search ||
    base.hash
  ) {
    return null;
  }

  base.pathname = base.pathname.replace(/\/*$/, "/");
  return base;
}
