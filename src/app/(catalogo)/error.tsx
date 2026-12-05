"use client";

import { ErrorSegmento, type PropsError } from "@/components/ErrorSegmento";

export default function ErrorCatalogo(props: PropsError) {
  return <ErrorSegmento {...props} titulo="No pudimos cargar los productos" />;
}
