import Image from "next/image";
import type { Producto } from "@/lib/tipos";

interface Props {
  producto: Pick<Producto, "image_url">;
  sizes: string;
  preload?: boolean;
  alt?: string;
}

/** En los listados el nombre está al lado, por eso la imagen no lo repite. */
export function ImagenProducto({ producto, sizes, preload, alt = "" }: Props) {
  if (!producto.image_url) return <span className="sin-imagen" />;

  return <Image src={producto.image_url} alt={alt} width={1000} height={1000} sizes={sizes} preload={preload} />;
}
