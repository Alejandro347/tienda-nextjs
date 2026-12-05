import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { api, ErrorApi } from "./api";
import type { Pagina, Producto } from "./tipos";

export const ETIQUETA_PRODUCTOS = "productos";
const POR_PAGINA = 8;

export async function obtenerProductos(buscar: string, pagina: number): Promise<Pagina<Producto>> {
  "use cache";
  cacheTag(ETIQUETA_PRODUCTOS);
  cacheLife("minutes");

  const filtros = new URLSearchParams({ page: String(pagina), per_page: String(POR_PAGINA) });
  if (buscar) filtros.set("search", buscar);
  return api<Pagina<Producto>>(`/products?${filtros}`);
}

/** Productos cuyas páginas se preparan al compilar. Las demás se crean en la primera visita. */
export async function obtenerIdsDeProductos(): Promise<string[]> {
  const { data } = await api<Pagina<Producto>>("/products?per_page=100");
  return data.map(({ id }) => String(id));
}

/** Devuelve null si el producto no existe. */
export async function obtenerProducto(id: string): Promise<Producto | null> {
  "use cache";
  cacheTag(ETIQUETA_PRODUCTOS);
  cacheLife("minutes");

  if (!/^\d+$/.test(id)) return null;
  try {
    return (await api<{ data: Producto }>(`/products/${id}`)).data;
  } catch (error) {
    if (error instanceof ErrorApi && error.estado === 404) return null;
    throw error;
  }
}
