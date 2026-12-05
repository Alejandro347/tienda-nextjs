"use client";

import { useActionState } from "react";
import type { EstadoFormulario } from "@/lib/tipos";

interface Props {
  accion: () => Promise<EstadoFormulario>;
  texto: string;
  enProceso: string;
  clase?: string;
}

/** Botón que ejecuta una Server Action y muestra su error, si lo hay. */
export function BotonAccion({ accion, texto, enProceso, clase }: Props) {
  const [{ mensaje }, enviar, enviando] = useActionState(accion, {});

  return (
    <form action={enviar}>
      <button className={clase} disabled={enviando}>{enviando ? enProceso : texto}</button>
      {mensaje && <p className="fallo" role="alert">{mensaje}</p>}
    </form>
  );
}
