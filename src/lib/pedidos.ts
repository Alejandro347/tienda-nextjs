import "server-only";

import { notFound } from "next/navigation";
import { ErrorApi } from "./api";
import { apiPrivada } from "./sesion";
import type { Pagina, Pedido } from "./tipos";

export function obtenerPedidos(pagina: number) {
  return apiPrivada<Pagina<Pedido>>(`/orders?page=${pagina}`, { volverA: "/pedidos" });
}

export function obtenerPedido(id: string) {
  return pedido(id, "", "GET");
}

/** Pregunta a Stripe, a través de la API, si el pedido ya se pagó. */
export function confirmarPago(id: string) {
  return pedido(id, "/checkout/confirm", "POST");
}

async function pedido(id: string, accion: string, metodo: "GET" | "POST"): Promise<Pedido> {
  if (!/^\d+$/.test(id)) notFound();
  try {
    return (await apiPrivada<{ data: Pedido }>(`/orders/${id}${accion}`, { metodo, volverA: `/checkout/${id}` })).data;
  } catch (error) {
    // La API responde 403 o 404 si el pedido es de otra persona.
    if (error instanceof ErrorApi && [403, 404].includes(error.estado)) notFound();
    throw error;
  }
}
