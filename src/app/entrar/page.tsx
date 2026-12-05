import type { Metadata } from "next";
import Link from "next/link";
import { FormularioSesion } from "@/components/FormularioSesion";
import { texto } from "@/lib/parametros";
import { rutaInterna } from "@/lib/rutas";
import { entrar } from "@/lib/acciones-sesion";

export const metadata: Metadata = { title: "Entrar" };

export default async function PaginaEntrar({ searchParams }: PageProps<"/entrar">) {
  const parametros = await searchParams;
  const siguiente = rutaInterna(texto(parametros.siguiente));

  return (
    <div className="hoja">
      <h1>Entrar</h1>
      {parametros.vencida && <p role="status">Tu sesión venció. Entra de nuevo para continuar.</p>}
      <FormularioSesion
        accion={entrar}
        boton="Entrar"
        siguiente={siguiente}
        campos={[
          { nombre: "email", etiqueta: "Correo", tipo: "email", autoComplete: "email" },
          { nombre: "password", etiqueta: "Contraseña", tipo: "password", autoComplete: "current-password" },
        ]}
      />
      <p>
        ¿No tienes cuenta?{" "}
        <Link href={`/registro?siguiente=${encodeURIComponent(siguiente)}`}>Crear cuenta</Link>
      </p>
    </div>
  );
}
