// Proporción de respaldo si una foto no se pudo medir
export const DEFAULT_RATIO = 3 / 2;

// Configuración del layout. "targets" es la suma de proporciones que busca cada fila
// (cicla). Una fila con suma S ocupa un alto de aproximadamente ancho / S.
export const LAYOUT = {
  desktop: { targets: [2.4, 3.2, 2.0, 2.8], minLast: 1.6, minRow: 1.2 },
  mobile: { targets: [1.4, 1.9, 1.3], minLast: 1.0, minRow: 0.8 },
};

/** Proporción de una foto: usa width/height del backend o la medida en el navegador. */
export function getRatio(item, measured = {}) {
  if (item.width && item.height) return item.width / item.height;
  return measured[item.id] || null;
}

function sumOf(items) {
  return items.reduce((total, item) => total + item.ratio, 0);
}

/** Corta la lista en dos filas lo más parejas posible. Devuelve null si no hay corte válido. */
function splitEvenly(pool, minRow) {
  let best = null;

  for (let k = 1; k < pool.length; k += 1) {
    const a = pool.slice(0, k);
    const b = pool.slice(k);
    const sa = sumOf(a);
    const sb = sumOf(b);

    if (sa < minRow || sb < minRow) continue;

    const diff = Math.abs(sa - sb);
    if (!best || diff < best.diff) best = { rows: [a, b], diff };
  }

  return best ? best.rows : null;
}

/**
 * Agrupa las fotos en filas según su proporción.
 * Cada foto conserva su índice original para abrir bien el lightbox.
 */
export function buildRows(items = [], ratioOf, mode = 'desktop') {
  const { targets, minLast, minRow } = LAYOUT[mode];
  const rows = [];
  let i = 0;

  while (i < items.length) {
    const target = targets[rows.length % targets.length];
    const row = [];
    let sum = 0;

    while (i < items.length) {
      const ratio = ratioOf(items[i]);

      // Si sumar la próxima foto aleja la fila del objetivo, se cierra acá
      if (row.length > 0 && Math.abs(sum + ratio - target) >= Math.abs(sum - target)) break;

      row.push({ ...items[i], index: i, ratio });
      sum += ratio;
      i += 1;

      if (sum >= target) break;
    }

    rows.push(row);
  }

  // Última fila demasiado chica: se reparte con la anterior para que no quede aislada
  const last = rows[rows.length - 1];

  if (rows.length > 1 && sumOf(last) < minLast) {
    const pool = [...rows[rows.length - 2], ...last];
    const split = splitEvenly(pool, minRow);

    rows.splice(rows.length - 2, 2, ...(split || [pool]));
  }

  return rows;
}

/** Estilo de cada foto: reparte el ancho de la fila según su forma y conserva su proporción. */
export function getImageStyle(ratio = DEFAULT_RATIO) {
  return { flex: `${ratio} 1 0%`, aspectRatio: ratio };
}
