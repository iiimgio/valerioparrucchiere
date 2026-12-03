export function assetUrl(path) {
  if (!path || path.startsWith('http')) return path;
  const base =
    (typeof window !== 'undefined' && window.VALERIO_WP_CONFIG?.themeUrl) || '';
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
