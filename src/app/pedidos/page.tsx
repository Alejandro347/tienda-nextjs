import type { Metadata } from "next";
import { Suspense } from "react";
import { HistorialPedidos } from "@/components/HistorialPedidos";

export const metadata: Metadata = { title: "Mis pedidos" };

export default function PaginaPedidos({ searchParams }: PageProps<"/pedidos">) {
  return (
    <div className="hoja ancha">
      <h1>Mis pedidos</h1>
      <Suspense fallback={<div role="status"><span className="oculto">Cargando pedidos…</span><div className="espera" /><div className="espera" /></div>}>
        <HistorialPedidos searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
