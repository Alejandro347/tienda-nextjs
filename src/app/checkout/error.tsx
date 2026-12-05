"use client";

import { ErrorSegmento, type PropsError } from "@/components/ErrorSegmento";

export default function ErrorCheckout(props: PropsError) {
  return <ErrorSegmento {...props} titulo="No pudimos cargar tu pago" />;
}
