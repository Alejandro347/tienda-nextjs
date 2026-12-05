import { obtenerProductos } from "@/lib/productos";
import { TarjetaProducto } from "./TarjetaProducto";

export async function OtrosProductos({ excepto }: { excepto: number }) {
  const { data } = await obtenerProductos("", 1);
  const otros = data.filter(({ id }) => id !== excepto).slice(0, 4);
  if (otros.length === 0) return null;

  return (
    <section>
      <h2 className="subtitulo">Otros productos</h2>
      <ul className="telas">{otros.map((producto) => <TarjetaProducto key={producto.id} producto={producto} />)}</ul>
    </section>
  );
}
