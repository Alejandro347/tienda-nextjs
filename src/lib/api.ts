import "server-only";

import { unstable_rethrow } from "next/navigation";

export class ErrorApi extends Error {
  constructor(
    readonly estado: number,
    mensaje: string,
    readonly errores: Record<string, string[]> = {},
  ) {
    super(mensaje);
  }
}

interface RespuestaError {
  message?: string;
  errors?: Record<string, string[]>;
}

interface Opciones {
  metodo?: "GET" | "POST";
  token?: string;
  cuerpo?: unknown;
}

/** Llama a la API desde el servidor. El navegador nunca se comunica con ella ni ve el token. */
export async function api<T>(ruta: string, { metodo = "GET", token, cuerpo }: Opciones = {}): Promise<T> {
  const respuesta = await fetch(`${process.env.BASE_URL}/api${ruta}`, {
    method: metodo,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: cuerpo === undefined ? undefined : JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(20_000),
  }).catch((causa: unknown) => {
    unstable_rethrow(causa); // Next.js interrumpe así las peticiones al preparar una página.
    console.error("La API no responde:", causa);
    throw new ErrorApi(503, "No pudimos conectar con la tienda. Inténtalo de nuevo en un momento.");
  });

  if (!respuesta.ok) {
    const error = (await respuesta.json().catch(() => null)) as RespuestaError | null;
    throw new ErrorApi(respuesta.status, error?.message ?? "La tienda no pudo responder.", error?.errors);
  }
  return (respuesta.status === 204 ? undefined : await respuesta.json()) as T;
}
