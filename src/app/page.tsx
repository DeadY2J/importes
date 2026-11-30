import { audiosDeEjemplo, catalogo, condiciones, impuesto, moneda, negocio } from "@/importes/config";
import { eslogan, nombreMarca } from "@/importes/marca";
import { modoDemo } from "@/importes/seguridad";
import { Taller } from "./taller";

export const dynamic = "force-dynamic";

export default function Inicio() {
  return (
    <Taller
      demo={modoDemo()}
      marca={{ nombre: nombreMarca, eslogan: eslogan() }}
      negocio={negocio}
      catalogo={catalogo.map(({ id, nombre, unidad, precio }) => ({ id, nombre, unidad, precio }))}
      ejemplos={audiosDeEjemplo}
      moneda={moneda}
      descuentoMax={condiciones.descuentoMaxPct}
      impuesto={impuesto}
    />
  );
}
