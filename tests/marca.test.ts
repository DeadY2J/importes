import { describe, expect, it } from "vitest";
import { marca } from "@/presupuestin/config";
import { eslogan, nombreMarca } from "@/presupuestin/marca";
import { buscarModismos } from "@/presupuestin/neutro";
import type { TerminoMercado } from "@/presupuestin/tipos";

describe("marca", () => {
  it("se llama Importes y por defecto muestra el eslogan completo", () => {
    expect(nombreMarca).toBe("Importes");
    expect(marca.termino).toBe("ambos");
    expect(eslogan()).toBe("Presupuestos y cotizaciones firmados desde WhatsApp");
  });

  it("adapta la palabra al mercado y concuerda en género", () => {
    expect(eslogan("presupuestos")).toBe("Presupuestos firmados desde WhatsApp");
    expect(eslogan("cotizaciones")).toBe("Cotizaciones firmadas desde WhatsApp");
  });

  it("un valor desconocido cae en el eslogan completo", () => {
    expect(eslogan("otro" as TerminoMercado)).toBe(eslogan("ambos"));
  });

  it("los eslóganes están en español neutro", () => {
    for (const t of ["ambos", "presupuestos", "cotizaciones"] as const) expect(buscarModismos(eslogan(t))).toEqual([]);
  });
});
