// Pruebas del texto del precio de entrada. Ejecutar con: npm test
import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { formatearEntrada } from "../lib/precio.ts";

describe("formatearEntrada", () => {
  it("muestra un precio entero sin decimales", () => {
    assert.equal(formatearEntrada(1), "Entrada: $1");
    assert.equal(formatearEntrada(25), "Entrada: $25");
  });

  it("muestra dos decimales cuando el precio los tiene", () => {
    assert.equal(formatearEntrada(1.5), "Entrada: $1.50");
    assert.equal(formatearEntrada(3.75), "Entrada: $3.75");
  });

  it("muestra 'Entrada gratis' cuando el precio es 0", () => {
    assert.equal(formatearEntrada(0), "Entrada gratis");
  });

  it("muestra 'Consultar entrada' cuando no hay precio", () => {
    assert.equal(formatearEntrada(null), "Consultar entrada");
  });
});
