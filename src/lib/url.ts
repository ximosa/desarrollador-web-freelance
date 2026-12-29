/**
 * Construye una URL interna respetando la ruta base de despliegue
 * (p. ej. `/` en desarrollo o `/desarrollador-web-freelance/` en GitHub Pages).
 */
export function withBase(path: string): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const cleanBase = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (cleanPath === '/') {
    return `${cleanBase}/`;
  }
  return `${cleanBase}${cleanPath}`;
}
