"use client";

import Link from "next/link";
import { useState } from "react";
import { limite, useCarrito } from "@/lib/carrito";
import type { Producto } from "@/lib/tipos";
import { Cantidad } from "./Cantidad";

export function AgregarAlCarrito({ producto }: { producto: Producto }) {
  const [cantidad, setCantidad] = useState(1);
  const enCarrito = useCarrito(({ articulos }) => articulos.find(({ id }) => id === producto.id)?.cantidad ?? 0);
  const agregar = useCarrito((carrito) => carrito.agregar);
  const disponibles = limite(producto) - enCarrito;

  return (
    <div className="agregar">
      {disponibles > 0 && (
        <div className="junto">
          <Cantidad valor={Math.min(cantidad, disponibles)} maximo={disponibles} nombre={producto.name} onCambiar={setCantidad} />
          <button onClick={() => { agregar(producto, Math.min(cantidad, disponibles)); setCantidad(1); }}>
            Agregar al carrito
          </button>
        </div>
      )}
      <p role="status">
        {enCarrito > 0 && <>Tienes {enCarrito} en el carrito. <Link href="/carrito">Ver carrito</Link></>}
      </p>
    </div>
  );
}
