"use client";

import Link from "next/link";
import { useCarrito } from "@/lib/carrito";

export function EnlaceCarrito() {
  const unidades = useCarrito(({ articulos }) => articulos.reduce((suma, { cantidad }) => suma + cantidad, 0));

  return (
    <Link href="/carrito" className="carrito">
      Carrito <span aria-hidden="true">{unidades}</span>
      <span className="oculto">, {unidades} {unidades === 1 ? "producto" : "productos"}</span>
    </Link>
  );
}
