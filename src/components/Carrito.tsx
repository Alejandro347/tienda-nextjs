"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { crearPedido, type ResultadoPedido } from "@/lib/acciones-pedidos";
import { limite, useCarrito } from "@/lib/carrito";
import { precio } from "@/lib/formato";
import { Cantidad } from "./Cantidad";
import { ImagenProducto } from "./ImagenProducto";

export function Carrito() {
  const { articulos, cambiar, quitar, vaciar } = useCarrito();
  const [fallo, setFallo] = useState<Extract<ResultadoPedido, { mensaje: string }> | null>(null);
  const [creando, iniciar] = useTransition();
  const router = useRouter();

  if (articulos.length === 0 && !creando) {
    return (
      <>
        <p>Todavía no has agregado productos.</p>
        <Link href="/" className="boton">Ver productos</Link>
      </>
    );
  }

  const continuar = () =>
    iniciar(async () => {
      setFallo(null);
      const resultado = await crearPedido(articulos.map(({ id, cantidad }) => ({ id, cantidad })));
      if ("pedido" in resultado) {
        router.push(`/checkout/${resultado.pedido}`);
        vaciar();
      } else {
        setFallo(resultado);
      }
    });

  return (
    <>
      <ul className="lineas">
        {articulos.map((articulo) => (
          <li key={articulo.id}>
            <ImagenProducto producto={articulo} sizes="6rem" />
            <div>
              <Link href={`/productos/${articulo.id}`}>{articulo.name}</Link>
              <span>{precio(articulo.price)} cada uno</span>
              {fallo?.errores[articulo.id] && <span className="fallo">{fallo.errores[articulo.id]}</span>}
            </div>
            <Cantidad valor={articulo.cantidad} maximo={limite(articulo)} nombre={articulo.name} onCambiar={(cantidad) => cambiar(articulo.id, cantidad)} />
            <button className="enlace" onClick={() => quitar(articulo.id)} aria-label={`Quitar ${articulo.name}`}>Quitar</button>
          </li>
        ))}
      </ul>
      <p className="total">Total <strong>{precio(articulos.reduce((suma, { price, cantidad }) => suma + price * cantidad, 0))}</strong></p>
      {fallo && <p className="fallo" role="alert">{Object.keys(fallo.errores).length > 0 ? "Revisa los productos marcados." : fallo.mensaje}</p>}
      <button onClick={continuar} disabled={creando}>{creando ? "Creando tu pedido…" : "Continuar al pago"}</button>
    </>
  );
}
