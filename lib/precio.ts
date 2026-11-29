/* ---------------------------------------------------------------------------
 * Texto del precio de entrada de un hito (campo `precio` de `hitos`).
 * Se usa en las tarjetas (Inicio, Oculto, Favoritos) para que no parezca que
 * "el lugar cuesta $1": lo que se cobra es la entrada.
 * ------------------------------------------------------------------------- */

// "Entrada: $1" / "Entrada: $1.50" / "Entrada gratis" / "Consultar entrada"
export function formatearEntrada(precio: number | null): string {
  if (precio === null) return "Consultar entrada";
  if (precio <= 0) return "Entrada gratis";
  const monto = Number.isInteger(precio) ? String(precio) : precio.toFixed(2);
  return `Entrada: $${monto}`;
}
