"use server";

import { redirect } from "next/navigation";
import { api, ErrorApi } from "./api";
import { rutaInterna } from "./rutas";
import { borrarSesion, guardarSesion, obtenerToken } from "./sesion";
import type { EstadoFormulario, Sesion } from "./tipos";

export async function entrar(_: EstadoFormulario, datos: FormData) {
  return abrirSesion("/auth/login", datos, ["email", "password"]);
}

export async function registrarse(_: EstadoFormulario, datos: FormData) {
  return abrirSesion("/auth/register", datos, ["name", "email", "password", "password_confirmation"]);
}

export async function salir() {
  const token = await obtenerToken();
  // La cookie se borra aunque la API no responda o el token ya haya vencido.
  if (token) await api("/auth/logout", { metodo: "POST", token }).catch(() => null);
  await borrarSesion();
  redirect("/");
}

async function abrirSesion(ruta: string, datos: FormData, campos: string[]): Promise<EstadoFormulario> {
  const cuerpo = Object.fromEntries(campos.map((campo) => [campo, String(datos.get(campo) ?? "")]));

  try {
    await guardarSesion(await api<Sesion>(ruta, { metodo: "POST", cuerpo }));
  } catch (error) {
    if (!(error instanceof ErrorApi)) throw error;
    const { name = "", email } = cuerpo;
    return { mensaje: error.message, errores: error.errores, valores: { name, email } };
  }

  redirect(rutaInterna(datos.get("siguiente")));
}
