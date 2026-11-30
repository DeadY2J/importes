/**
 * Nombre y eslogan de la app. La palabra del eslogan depende del mercado
 * (ver `marca.termino` en config.ts) y concuerda en género con el sustantivo.
 */
import { marca } from "./config";
import type { TerminoMercado } from "./tipos";

const ESLOGANES: Record<TerminoMercado, string> = {
  ambos: "Presupuestos y cotizaciones firmados desde WhatsApp",
  presupuestos: "Presupuestos firmados desde WhatsApp",
  cotizaciones: "Cotizaciones firmadas desde WhatsApp",
};

export function eslogan(termino: TerminoMercado = marca.termino): string {
  return ESLOGANES[termino] ?? ESLOGANES.ambos;
}

export const nombreMarca = marca.nombre;
