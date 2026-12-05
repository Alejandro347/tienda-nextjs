export default function CargandoCatalogo() {
  return (
    <div className="telas" role="status">
      <span className="oculto">Cargando productos…</span>
      {Array.from({ length: 8 }, (_, i) => <div key={i} className="tela-vacia" />)}
    </div>
  );
}
