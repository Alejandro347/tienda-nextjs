import Link from "next/link";
import { precio } from "@/lib/formato";
import type { Producto } from "@/lib/tipos";
import { ImagenProducto } from "./ImagenProducto";

export function TarjetaProducto({ producto, prioritaria = false }: { producto: Producto; prioritaria?: boolean }) {
  return (
    <li>
      <Link href={`/productos/${producto.id}`}>
        <ImagenProducto producto={producto} sizes="(min-width: 60rem) 25vw, 50vw" preload={prioritaria} />
        <span className="rotulo">
          <strong>{producto.name}</strong>
          <span>{producto.stock > 0 ? precio(producto.price) : "Agotado"}</span>
        </span>
      </Link>
    </li>
  );
}
