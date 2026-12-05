/** Satu validator alamat produksi, dipakai konfigurasi dan proses final build. */
export function resolveSiteUrl(value) {
  if (!value?.trim()) return undefined;
  const url = new URL(value.trim());
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/' ||
    !url.hostname.includes('.') ||
    /(^|\.)(localhost|example\.(com|org|net)|test|invalid|local)$/.test(url.hostname) ||
    /^(\d{1,3}\.){3}\d{1,3}$/.test(url.hostname)
  ) {
    throw new Error('SITE_URL harus origin HTTPS produksi yang nyata, tanpa path, query, atau placeholder.');
  }
  return url.origin;
}
