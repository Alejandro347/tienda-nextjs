"use client";

import { ErrorSegmento, type PropsError } from "@/components/ErrorSegmento";

export default function ErrorPedidos(props: PropsError) {
  return <ErrorSegmento {...props} titulo="No pudimos cargar tus pedidos" />;
}
