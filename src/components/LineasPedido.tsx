import { precio } from "@/lib/formato";
import type { Pedido } from "@/lib/tipos";

export function LineasPedido({ pedido }: { pedido: Pedido }) {
  return (
    <>
      <ul className="lineas">
        {pedido.items.map((linea) => (
          <li key={linea.product_id}>
            <div>{linea.quantity} × {linea.product_name}</div>
            <span>{precio(linea.unit_price * linea.quantity)}</span>
          </li>
        ))}
      </ul>
      <p className="total">Total <strong>{precio(pedido.total)}</strong></p>
    </>
  );
}
