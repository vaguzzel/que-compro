// Historial crudo: cada semana se guarda TODO lo que calzó en cada súper, no solo el resumen.
// Sirve para analizar ofertas y alzas a lo largo del tiempo (data/history/AAAA-MM-DD.csv).

const cell = (v) => {
  const s = v == null ? "" : String(v);
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};
const row = (vals) => vals.map(cell).join(",");

export const OBS_COLUMNS = [
  "fecha", "producto_id", "unidad", "super", "item", "url",
  "precio", "precio_normal", "en_oferta", "precio_gondola", "precio_normal_gondola"
];

// obs: { [productId]: [{ store, name, url, price, list, shelf, shelfList }] }
// precio y precio_normal van en la unidad del catálogo; los *_gondola, tal como los publica el súper.
export function observationsCsv(date, obs, products) {
  const lines = [row(OBS_COLUMNS)];
  for (const id of Object.keys(obs)) {
    for (const o of obs[id]) {
      lines.push(row([
        date, id, products[id] ? products[id].unit : "", o.store, o.name, o.url,
        o.price, o.list, o.list > o.price ? 1 : 0, o.shelf, o.shelfList
      ]));
    }
  }
  return lines.join("\n") + "\n";
}

// storeStats: { [storeName]: { ok, fail, blocked } }
export function storesCsv(date, storeStats) {
  const lines = [row(["fecha", "super", "busquedas_ok", "busquedas_error", "bloqueado"])];
  for (const [name, s] of Object.entries(storeStats)) lines.push(row([date, name, s.ok, s.fail, s.blocked ? 1 : 0]));
  return lines.join("\n") + "\n";
}
