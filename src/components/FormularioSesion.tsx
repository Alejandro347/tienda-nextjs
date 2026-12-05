"use client";

import { useActionState } from "react";
import type { EstadoFormulario } from "@/lib/tipos";

interface Campo {
  nombre: string;
  etiqueta: string;
  tipo: "text" | "email" | "password";
  autoComplete: string;
  ayuda?: string;
}

interface Props {
  accion: (estado: EstadoFormulario, datos: FormData) => Promise<EstadoFormulario>;
  boton: string;
  siguiente: string;
  campos: Campo[];
}

export function FormularioSesion({ accion, boton, siguiente, campos }: Props) {
  const [{ mensaje, errores, valores }, enviar, enviando] = useActionState(accion, {});
  const hayErroresDeCampo = Object.keys(errores ?? {}).length > 0;

  return (
    <form action={enviar} className="formulario">
      <input type="hidden" name="siguiente" value={siguiente} />
      {mensaje && !hayErroresDeCampo && <p className="fallo" role="alert">{mensaje}</p>}
      {campos.map(({ nombre, etiqueta, tipo, autoComplete, ayuda }) => {
        const error = errores?.[nombre]?.[0];
        return (
          <div key={nombre}>
            <label htmlFor={nombre}>{etiqueta}</label>
            <input
              id={nombre}
              name={nombre}
              type={tipo}
              autoComplete={autoComplete}
              defaultValue={valores?.[nombre]}
              aria-invalid={Boolean(error)}
              aria-describedby={error || ayuda ? `${nombre}-nota` : undefined}
              required
            />
            {(error || ayuda) && (
              <p id={`${nombre}-nota`} className={error ? "fallo" : "ayuda"} role={error ? "alert" : undefined}>{error ?? ayuda}</p>
            )}
          </div>
        );
      })}
      <button disabled={enviando}>{enviando ? "Un momento…" : boton}</button>
    </form>
  );
}
