import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BotonAccion } from "@/components/BotonAccion";
import { LineasPedido } from "@/components/LineasPedido";
import { pagarPedido } from "@/lib/acciones-pedidos";
import { obtenerPedido } from "@/lib/pedidos";

export const metadata: Metadata = { title: "Pagar pedido" };

export default async function Checkout({ params, searchParams }: PageProps<"/checkout/[id]">) {
  const { id } = await params;
  const pedido = await obtenerPedido(id);
  if (pedido.status === "paid") redirect(`/checkout/${id}/confirmacion`);

  if (pedido.status === "cancelled") {
    return (
      <div className="hoja">
        <h1>Este pedido fue cancelado</h1>
        <p>Si aún quieres los productos, agrégalos de nuevo al carrito.</p>
        <Link href="/" className="boton">Ver productos</Link>
      </div>
    );
  }

  return (
    <div className="hoja">
      <h1>Paga tu pedido {pedido.id}</h1>
      {(await searchParams).pago === "cancelado" && (
        <p className="fallo" role="status">No se hizo ningún cobro. Puedes intentarlo de nuevo.</p>
      )}
      <LineasPedido pedido={pedido} />
      <BotonAccion accion={pagarPedido.bind(null, pedido.id)} texto="Pagar con Stripe" enProceso="Abriendo Stripe…" />
      <p className="ayuda">Stripe procesa el pago. Esta tienda no recibe los datos de tu tarjeta.</p>
    </div>
  );
}
