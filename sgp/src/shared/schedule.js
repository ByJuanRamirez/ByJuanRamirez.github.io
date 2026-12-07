// Calendario de cuotas de ahorro. Lo usan el servidor (al crear la meta) y el asistente (vista previa).
// Las fechas son cadenas 'YYYY-MM-DD' y se calculan en UTC para no depender de la zona horaria.

export const FREQUENCIES = {
  semanal: 'Semanal',
  quincenal: 'Quincenal',
  mensual: 'Mensual',
};

const toDate = (s) => new Date(`${s}T00:00:00Z`);
const toStr = (d) => d.toISOString().slice(0, 10);

function addMonths(start, n) {
  const d = toDate(start);
  const day = d.getUTCDate();
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, last));
  return toStr(target);
}

export function nthDate(start, frequency, i) {
  if (frequency === 'mensual') return addMonths(start, i);
  const step = frequency === 'semanal' ? 7 : 15;
  const d = toDate(start);
  d.setUTCDate(d.getUTCDate() + step * i);
  return toStr(d);
}

/** Fechas de cuota desde start hasta end (incluida). Siempre al menos una. */
export function scheduleDates(start, end, frequency) {
  const dates = [];
  for (let i = 0; i < 1000; i++) {
    const d = nthDate(start, frequency, i);
    if (d > end && dates.length) break;
    dates.push(d);
    if (d >= end) break;
  }
  return dates;
}

/** Divide el total en n cuotas de 2 decimales; la última absorbe el redondeo. */
export function splitAmount(total, n) {
  const cents = Math.round(Number(total) * 100);
  const base = Math.floor(cents / n);
  return Array.from({ length: n }, (_, i) => (i === n - 1 ? cents - base * (n - 1) : base) / 100);
}

export function buildInstallments({ target_amount, start_date, end_date, frequency }) {
  const dates = scheduleDates(start_date, end_date, frequency);
  const amounts = splitAmount(target_amount, dates.length);
  return dates.map((due_date, i) => ({ seq: i + 1, due_date, amount: amounts[i] }));
}

export function todayISO() {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
