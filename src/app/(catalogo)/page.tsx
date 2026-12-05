import Link from "next/link";
import { Paginacion } from "@/components/Paginacion";
import { TarjetaProducto } from "@/components/TarjetaProducto";
import { numeroDePagina, texto } from "@/lib/parametros";
import { obtenerProductos } from "@/lib/productos";

export default async function Catalogo({ searchParams }: PageProps<"/">) {
  const parametros = await searchParams;
  const buscar = texto(parametros.buscar).slice(0, 100);
  const { data: productos, meta } = await obtenerProductos(buscar, numeroDePagina(parametros.pagina));

  if (productos.length === 0) {
    return (
      <div className="hoja">
        <h2>{buscar ? `No hay productos con “${buscar}”` : "No hay productos en esta página"}</h2>
        <Link href="/" className="boton">Ver todos los productos</Link>
      </div>
    );
  }

  return (
    <section aria-label="Productos">
      {buscar && <p className="resultado">Resultados para “{buscar}”. <Link href="/">Ver todos</Link></p>}
      <ul className="telas">
        {productos.map((producto, i) => <TarjetaProducto key={producto.id} producto={producto} prioritaria={i < 4} />)}
      </ul>
      <Paginacion meta={meta} ruta="/" filtros={buscar ? { buscar } : {}} />
    </section>
  );
}
