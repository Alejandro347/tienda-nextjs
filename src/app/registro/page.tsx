import type { Metadata } from "next";
import Link from "next/link";
import { FormularioSesion } from "@/components/FormularioSesion";
import { texto } from "@/lib/parametros";
import { rutaInterna } from "@/lib/rutas";
import { registrarse } from "@/lib/acciones-sesion";

export const metadata: Metadata = { title: "Crear cuenta" };

export default async function PaginaRegistro({ searchParams }: PageProps<"/registro">) {
  const parametros = await searchParams;
  const siguiente = rutaInterna(texto(parametros.siguiente));

  return (
    <div className="hoja">
      <h1>Crear cuenta</h1>
      <FormularioSesion
        accion={registrarse}
        boton="Crear cuenta"
        siguiente={siguiente}
        campos={[
          { nombre: "name", etiqueta: "Nombre", tipo: "text", autoComplete: "name" },
          { nombre: "email", etiqueta: "Correo", tipo: "email", autoComplete: "email" },
          { nombre: "password", etiqueta: "Contraseña", tipo: "password", autoComplete: "new-password", ayuda: "8 caracteres o más, con letras y números." },
          { nombre: "password_confirmation", etiqueta: "Repite la contraseña", tipo: "password", autoComplete: "new-password" },
        ]}
      />
      <p>
        ¿Ya tienes cuenta?{" "}
        <Link href={`/entrar?siguiente=${encodeURIComponent(siguiente)}`}>Entrar</Link>
      </p>
    </div>
  );
}
