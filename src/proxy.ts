import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_SESION, opcionesCookie } from "@/lib/cookie";
import { rutaEntrar } from "@/lib/rutas";
import type { Sesion } from "@/lib/tipos";

const RENOVAR_ANTES_DE = 15 * 60;

/** Protege las rutas privadas y mantiene al día la cookie de sesión. */
export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const token = request.cookies.get(COOKIE_SESION)?.value;

  if (pathname === "/entrar") {
    const respuesta = NextResponse.next();
    if (searchParams.has("vencida")) respuesta.cookies.delete(COOKIE_SESION);
    return respuesta;
  }

  if (!token) return NextResponse.redirect(new URL(rutaEntrar(pathname + search), request.url));

  const respuesta = NextResponse.next();
  if (segundosRestantes(token) < RENOVAR_ANTES_DE) {
    const sesion = await renovar(token);
    if (sesion) respuesta.cookies.set(COOKIE_SESION, sesion.access_token, opcionesCookie(sesion.expires_in));
  }
  return respuesta;
}

export const config = { matcher: ["/entrar", "/pedidos/:path*", "/checkout/:path*"] };

function segundosRestantes(token: string): number {
  try {
    const { exp } = JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString()) as { exp: number };
    return exp - Date.now() / 1000;
  } catch {
    return Infinity; // No es un token legible: la API lo rechazará.
  }
}

async function renovar(token: string): Promise<Sesion | null> {
  try {
    const respuesta = await fetch(`${process.env.BASE_URL}/api/auth/refresh`, {
      method: "POST",
      headers: { Accept: "application/json", Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(5_000),
    });
    return respuesta.ok ? ((await respuesta.json()) as Sesion) : null;
  } catch {
    return null; // El token actual sigue sirviendo hasta que venza.
  }
}
