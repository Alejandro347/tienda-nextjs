import Link from "next/link";

export default function NoEncontrado() {
  return (
    <div className="hoja">
      <h1>No encontramos esta página</h1>
      <p>Puede que el producto ya no esté a la venta o que la dirección tenga un error.</p>
      <Link href="/" className="boton">Ver productos</Link>
    </div>
  );
}
