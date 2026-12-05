import Link from "next/link";
import { cancelarPedido } from "@/lib/acciones-pedidos";
import { dia } from "@/lib/formato";
import { numeroDePagina } from "@/lib/parametros";
import { obtenerPedidos } from "@/lib/pedidos";
import type { Pedido } from "@/lib/tipos";
import { BotonAccion } from "./BotonAccion";
import { LineasPedido } from "./LineasPedido";
import { Paginacion } from "./Paginacion";

const ESTADOS: Record<Pedido["status"], string> = { pending: "Pendiente de pago", paid: "Pagado", cancelled: "Cancelado" };

export async function HistorialPedidos({ searchParams }: Pick<PageProps<"/pedidos">, "searchParams">) {
  const { data: pedidos, meta } = await obtenerPedidos(numeroDePagina((await searchParams).pagina));

  if (pedidos.length === 0) {
    return (
      <>
        <p>Aquí verás tus compras.</p>
        <Link href="/" className="boton">Ver productos</Link>
      </>
    );
  }

  return (
    <>
      <ul className="pedidos">
        {pedidos.map((pedido) => (
          <li key={pedido.id}>
            <h2>Pedido {pedido.id} <span className={`estado ${pedido.status}`}>{ESTADOS[pedido.status]}</span></h2>
            <p>{dia(pedido.created_at)}</p>
            <LineasPedido pedido={pedido} />
            {pedido.status === "pending" && (
              <div className="junto">
                <Link href={`/checkout/${pedido.id}`} className="boton">Pagar</Link>
                <BotonAccion accion={cancelarPedido.bind(null, pedido.id)} texto="Cancelar pedido" enProceso="Cancelando…" clase="secundario" />
              </div>
            )}
          </li>
        ))}
      </ul>
      <Paginacion meta={meta} ruta="/pedidos" />
    </>
  );
}
