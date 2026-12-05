"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Producto } from "./tipos";

export interface Articulo extends Producto {
  cantidad: number;
}

/** Cantidad máxima de un mismo producto que acepta la API. */
const MAXIMO = 100;

interface Carrito {
  articulos: Articulo[];
  agregar: (producto: Producto, cantidad: number) => void;
  cambiar: (id: number, cantidad: number) => void;
  quitar: (id: number) => void;
  vaciar: () => void;
}

export const limite = ({ stock }: Producto) => Math.min(stock, MAXIMO);

export const useCarrito = create<Carrito>()(
  persist(
    (set) => ({
      articulos: [],
      agregar: (producto, cantidad) =>
        set(({ articulos }) => {
          const actual = articulos.find(({ id }) => id === producto.id);
          const nuevo = { ...producto, cantidad: Math.min((actual?.cantidad ?? 0) + cantidad, limite(producto)) };
          return { articulos: actual ? articulos.map((a) => (a === actual ? nuevo : a)) : [...articulos, nuevo] };
        }),
      cambiar: (id, cantidad) =>
        set(({ articulos }) => ({ articulos: articulos.map((a) => (a.id === id ? { ...a, cantidad } : a)) })),
      quitar: (id) => set(({ articulos }) => ({ articulos: articulos.filter((a) => a.id !== id) })),
      vaciar: () => set({ articulos: [] }),
    }),
    { name: "carrito" },
  ),
);
