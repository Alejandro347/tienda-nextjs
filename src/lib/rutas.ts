/** Solo acepta rutas de esta tienda, para no redirigir a otro sitio después de entrar. */
export function rutaInterna(ruta: unknown, porDefecto = "/"): string {
  if (typeof ruta !== "string" || !ruta.startsWith("/")) return porDefecto;

  const base = "http://tienda.local";
  const url = URL.canParse(ruta, base) ? new URL(ruta, base) : null;
  return url?.origin === base ? url.pathname + url.search : porDefecto;
}

export const rutaEntrar = (siguiente: string) => `/entrar?siguiente=${encodeURIComponent(siguiente)}`;
