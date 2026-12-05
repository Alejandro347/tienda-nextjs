import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AgregarAlCarrito } from "@/components/AgregarAlCarrito";
import { ImagenProducto } from "@/components/ImagenProducto";
import { OtrosProductos } from "@/components/OtrosProductos";
import { precio } from "@/lib/formato";
import { obtenerIdsDeProductos, obtenerProducto } from "@/lib/productos";

type Props = PageProps<"/productos/[id]">;

export async function generateStaticParams() {
  return (await obtenerIdsDeProductos()).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const producto = await obtenerProducto((await params).id);
  if (!producto) return { title: "Producto no encontrado" };

  const descripcion = `${producto.description ?? producto.name} Precio: ${precio(producto.price)}.`;
  return {
    title: producto.name,
    description: descripcion,
    openGraph: { title: producto.name, description: descripcion, images: producto.image_url ?? undefined },
  };
}

export default async function PaginaProducto({ params }: Props) {
  const producto = await obtenerProducto((await params).id);
  if (!producto) notFound();

  return (
    <>
      <article className="producto">
        <ImagenProducto producto={producto} alt={producto.name} sizes="(min-width: 60rem) 50vw, 100vw" preload />
        <div className="ficha">
          <h1>{producto.name}</h1>
          <p className="precio">{precio(producto.price)}</p>
          <p>{producto.description}</p>
          <p>{producto.stock > 0 ? `${producto.stock} disponibles` : "Agotado por ahora"}</p>
          {producto.stock > 0 && <AgregarAlCarrito producto={producto} />}
        </div>
      </article>
      <Suspense>
        <OtrosProductos excepto={producto.id} />
      </Suspense>
    </>
  );
}
