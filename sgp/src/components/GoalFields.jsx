import { FREQUENCIES, buildInstallments, nthDate, todayISO } from '../shared/schedule.js';
import { dateLabel, money } from '../lib/format.js';

export function emptyGoal() {
  const start = todayISO();
  return { name: '', target_amount: '', start_date: start, end_date: nthDate(start, 'mensual', 11), frequency: 'mensual', reminder_time: '09:00', notes: '' };
}

export function goalPreview(goal) {
  if (!(Number(goal.target_amount) > 0) || !goal.start_date || !goal.end_date || goal.end_date < goal.start_date) return [];
  return buildInstallments(goal);
}

/** Meta, plazo y cuotas, con vista previa del calendario de recordatorios. */
export default function GoalFields({ goal, onChange, currency = 'COP' }) {
  const set = (k) => (e) => onChange({ ...goal, [k]: e.target.value });
  const plan = goalPreview(goal);

  return (
    <div className="stack">
      <label className="field">
        <span>¿Para qué vas a ahorrar?</span>
        <input required placeholder="Ej. Viaje a Cartagena, fondo de emergencia…" value={goal.name} onChange={set('name')} maxLength={160} />
      </label>
      <div className="row-2">
        <label className="field">
          <span>Meta a ahorrar ({currency})</span>
          <input required type="number" min="1" step="any" inputMode="decimal" value={goal.target_amount} onChange={set('target_amount')} />
        </label>
        <label className="field">
          <span>Cuotas</span>
          <select value={goal.frequency} onChange={set('frequency')}>
            {Object.entries(FREQUENCIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
      </div>
      <div className="row-3">
        <label className="field">
          <span>Primera cuota</span>
          <input required type="date" value={goal.start_date} onChange={set('start_date')} />
        </label>
        <label className="field">
          <span>Plazo (fecha límite)</span>
          <input required type="date" min={goal.start_date} value={goal.end_date} onChange={set('end_date')} />
        </label>
        <label className="field">
          <span>Hora del recordatorio</span>
          <input type="time" value={goal.reminder_time} onChange={set('reminder_time')} />
        </label>
      </div>
      {plan.length > 0 && (
        <div className="plan">
          <p><strong>{plan.length} cuotas</strong> {FREQUENCIES[goal.frequency].toLowerCase()}es de <strong>{money(plan[0].amount, currency)}</strong>.
            Te avisaremos cada fecha para que no se te pase.</p>
          <ol className="plan-dates">
            {plan.slice(0, 6).map((p) => <li key={p.seq}>{dateLabel(p.due_date, { day: 'numeric', month: 'short' })}</li>)}
            {plan.length > 6 && <li className="muted">… {dateLabel(plan.at(-1).due_date, { day: 'numeric', month: 'short', year: 'numeric' })}</li>}
          </ol>
        </div>
      )}
    </div>
  );
}
