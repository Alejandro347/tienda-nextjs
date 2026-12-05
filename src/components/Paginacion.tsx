import Link from "next/link";
import type { Pagina } from "@/lib/tipos";

interface Props {
  meta: Pagina<unknown>["meta"];
  ruta: string;
  filtros?: Record<string, string>;
}

export function Paginacion({ meta, ruta, filtros = {} }: Props) {
  const { current_page: actual, last_page: ultima } = meta;
  if (ultima === 1) return null;

  const enlace = (pagina: number) => `${ruta}?${new URLSearchParams({ ...filtros, pagina: String(pagina) })}`;
  return (
    <nav className="paginas" aria-label="Páginas">
      {actual > 1 && <Link href={enlace(actual - 1)} className="boton secundario">Anterior</Link>}
      <span>Página {actual} de {ultima}</span>
      {actual < ultima && <Link href={enlace(actual + 1)} className="boton secundario">Siguiente</Link>}
    </nav>
  );
}
