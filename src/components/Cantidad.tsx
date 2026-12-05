"use client";

interface Props {
  valor: number;
  maximo: number;
  nombre: string;
  onCambiar: (cantidad: number) => void;
}

export function Cantidad({ valor, maximo, nombre, onCambiar }: Props) {
  return (
    <div className="cantidad" role="group" aria-label={`Cantidad de ${nombre}`}>
      <button type="button" aria-label="Quitar uno" disabled={valor <= 1} onClick={() => onCambiar(valor - 1)}>−</button>
      <output>{valor}</output>
      <button type="button" aria-label="Agregar uno" disabled={valor >= maximo} onClick={() => onCambiar(valor + 1)}>+</button>
    </div>
  );
}
