export function money(n, currency = 'COP') {
  const digits = ['COP', 'CLP', 'JPY'].includes(currency) ? 0 : 2;
  try {
    return new Intl.NumberFormat('es-CO', { style: 'currency', currency, maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(Number(n) || 0);
  } catch {
    return `${currency} ${(Number(n) || 0).toFixed(digits)}`;
  }
}

export function dateLabel(iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) {
  if (!iso) return '';
  const d = new Date(`${String(iso).slice(0, 10)}T12:00:00Z`);
  return new Intl.DateTimeFormat('es-CO', { ...opts, timeZone: 'UTC' }).format(d);
}

export function monthLabel(ym) {
  return dateLabel(`${ym}-01`, { month: 'long', year: 'numeric' });
}

export function shiftMonth(ym, delta) {
  const [y, m] = ym.split('-').map(Number);
  const d = new Date(Date.UTC(y, m - 1 + delta, 1));
  return d.toISOString().slice(0, 7);
}

export const KIND_LABEL = { ingreso: 'Ingresos', gasto: 'Gastos', egreso: 'Egresos' };
export const KIND_HINT = {
  ingreso: 'Salario, ventas, rentas…',
  gasto: 'Consumo variable: mercado, transporte, ocio…',
  egreso: 'Salidas fijas: arriendo, servicios, deudas…',
};
export const MODE_LABEL = { ahorro: 'Ahorro', presupuesto: 'Presupuesto', ambos: 'Ahorro y presupuesto' };

export const initials = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase();

export function timeAgo(iso) {
  if (!iso) return '';
  const t = new Date(`${String(iso).replace(' ', 'T')}Z`).getTime();
  const s = Math.max(0, (Date.now() - t) / 1000);
  if (s < 60) return 'hace un momento';
  if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
  if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
  return `hace ${Math.floor(s / 86400)} d`;
}
