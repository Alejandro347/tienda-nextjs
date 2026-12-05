import type { Metadata } from "next";
import { Carrito } from "@/components/Carrito";

export const metadata: Metadata = { title: "Carrito" };

export default function PaginaCarrito() {
  return (
    <div className="hoja ancha">
      <h1>Tu carrito</h1>
      <Carrito />
    </div>
  );
}
