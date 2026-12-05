"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ErrorApi } from "./api";
import { ETIQUETA_PRODUCTOS } from "./productos";
import { apiPrivada } from "./sesion";
import type { EstadoFormulario, Pedido } from "./tipos";

export type ResultadoPedido = { pedido: number } | { mensaje: string; errores: Record<number, string> };

export async function crearPedido(articulos: { id: number; cantidad: number }[]): Promise<ResultadoPedido> {
  try {
    const { data } = await apiPrivada<{ data: Pedido }>("/orders", {
      metodo: "POST",
      cuerpo: { items: articulos.map(({ id, cantidad }) => ({ product_id: id, quantity: cantidad })) },
      volverA: "/carrito",
    });
    actualizarVistas();
    return { pedido: data.id };
  } catch (error) {
    if (!(error instanceof ErrorApi)) throw error;
    // Alguien más pudo comprar las últimas unidades: el catálogo también debe mostrarlo.
    actualizarVistas();
    return { mensaje: error.message, errores: erroresPorProducto(error, articulos) };
  }
}

export async function pagarPedido(id: number): Promise<EstadoFormulario> {
  let url: string;
  try {
    ({ url } = await apiPrivada<{ url: string }>(`/orders/${id}/checkout`, { metodo: "POST", volverA: `/checkout/${id}` }));
  } catch (error) {
    if (!(error instanceof ErrorApi)) throw error;
    console.error(`No se pudo pagar el pedido ${id}:`, error.message);
    revalidatePath(`/checkout/${id}`);
    return { mensaje: error.estado >= 500 ? "No pudimos abrir Stripe. Tu pedido está guardado, inténtalo de nuevo." : error.message };
  }
  redirect(url);
}

export async function cancelarPedido(id: number): Promise<EstadoFormulario> {
  try {
    await apiPrivada(`/orders/${id}/cancel`, { metodo: "POST", volverA: "/pedidos" });
  } catch (error) {
    if (!(error instanceof ErrorApi)) throw error;
    actualizarVistas();
    return { mensaje: error.message };
  }
  actualizarVistas();
  return {};
}

/** Las existencias y el historial cambian con cada pedido. */
function actualizarVistas() {
  revalidateTag(ETIQUETA_PRODUCTOS, { expire: 0 });
  revalidatePath("/pedidos");
}

/** La API identifica cada error por su posición: "items.0.quantity". */
function erroresPorProducto({ errores }: ErrorApi, articulos: { id: number }[]): Record<number, string> {
  return Object.fromEntries(
    Object.entries(errores).flatMap(([campo, [mensaje]]) => {
      const articulo = articulos[Number(campo.split(".")[1])];
      return articulo ? [[articulo.id, mensaje]] : [];
    }),
  );
}
