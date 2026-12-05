"use client";

import { useEffect } from "react";

export interface PropsError {
  error: unknown;
  retry: () => void;
}

export function ErrorSegmento({ error, retry, titulo }: PropsError & { titulo: string }) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="hoja" role="alert">
      <h1>{titulo}</h1>
      <p>Puede ser un problema temporal de conexión con la tienda.</p>
      <button onClick={() => retry()}>Reintentar</button>
    </div>
  );
}
