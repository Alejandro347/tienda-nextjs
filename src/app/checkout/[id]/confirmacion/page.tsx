import type { Metadata } from "next";
import Link from "next/link";
import { LineasPedido } from "@/components/LineasPedido";
import { confirmarPago } from "@/lib/pedidos";

export const metadata: Metadata = { title: "Confirmación de compra" };

export default async function Confirmacion({ params }: PageProps<"/checkout/[id]/confirmacion">) {
  const pedido = await confirmarPago((await params).id);

  if (pedido.status !== "paid") {
    return (
      <div className="hoja">
        <h1>Aún no recibimos tu pago</h1>
        <p>Si acabas de pagar, espera unos segundos y recarga esta página.</p>
        <Link href={`/checkout/${pedido.id}`} className="boton">Volver al pago</Link>
      </div>
    );
  }

  return (
    <div className="hoja pagado">
      <h1>Gracias por tu compra</h1>
      <p>Recibimos el pago de tu pedido {pedido.id}.</p>
      <LineasPedido pedido={pedido} />
      <Link href="/pedidos" className="boton">Ver mis pedidos</Link>
    </div>
  );
}
