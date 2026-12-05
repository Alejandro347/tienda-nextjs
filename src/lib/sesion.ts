import "server-only";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ErrorApi } from "./api";
import { COOKIE_SESION, opcionesCookie } from "./cookie";
import { rutaEntrar } from "./rutas";
import type { Sesion } from "./tipos";

export async function obtenerToken() {
  return (await cookies()).get(COOKIE_SESION)?.value;
}

export async function guardarSesion(sesion: Sesion) {
  (await cookies()).set(COOKIE_SESION, sesion.access_token, opcionesCookie(sesion.expires_in));
}

export async function borrarSesion() {
  (await cookies()).delete(COOKIE_SESION);
}

/** Llama a la API como el usuario actual. Si la sesión no existe o venció, lo lleva a entrar. */
export async function apiPrivada<T>(
  ruta: string,
  { volverA, ...opciones }: { volverA: string; metodo?: "GET" | "POST"; cuerpo?: unknown },
): Promise<T> {
  const token = await obtenerToken();
  if (!token) redirect(rutaEntrar(volverA));

  try {
    return await api<T>(ruta, { ...opciones, token });
  } catch (error) {
    // El proxy borra la cookie vencida al recibir "vencida".
    if (error instanceof ErrorApi && error.estado === 401) redirect(`${rutaEntrar(volverA)}&vencida=1`);
    throw error;
  }
}
