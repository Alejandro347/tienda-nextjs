import Link from "next/link";
import { salir } from "@/lib/acciones-sesion";
import { obtenerToken } from "@/lib/sesion";

export async function MenuSesion() {
  if (!(await obtenerToken())) return <Link href="/entrar">Entrar</Link>;

  return (
    <>
      <Link href="/pedidos">Mis pedidos</Link>
      <form action={salir}><button className="enlace">Salir</button></form>
    </>
  );
}
