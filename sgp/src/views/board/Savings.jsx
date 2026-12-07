import { useState } from 'react';
import { api, useApi } from '../../lib/api.js';
import { dateLabel, money } from '../../lib/format.js';
import { FREQUENCIES, todayISO } from '../../shared/schedule.js';
import { useBoard, useBoardChange } from '../Board.jsx';
import GoalFields, { emptyGoal } from '../../components/GoalFields.jsx';
import TagPicker, { TagList } from '../../components/TagPicker.jsx';
import Modal from '../../components/Modal.jsx';

function Goal({ goal, currency, onChange }) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [notes, setNotes] = useState(goal.notes || '');
  const today = todayISO();
  const saved = goal.installments.reduce((s, i) => s + (i.paid_amount || 0), 0);
  const pct = Math.min(100, (saved / goal.target_amount) * 100);
  const nextDue = goal.installments.find((i) => !i.paid_at);
  const late = goal.installments.filter((i) => !i.paid_at && i.due_date < today).length;

  const run = async (fn) => { try { await fn(); onChange(); } catch (e) { alert(e.message); } };
  const togglePaid = (i) => run(() => api(`/installments/${i.id}/pay`, { method: i.paid_at ? 'DELETE' : 'POST' }));
  const moveDate = (i, due_date) => run(() => api(`/installments/${i.id}`, { method: 'PATCH', body: { due_date } }));
  const setTags = (tags) => run(() => api(`/goals/${goal.id}`, { method: 'PATCH', body: { tags } }));
  const setReminder = (reminder_time) => run(() => api(`/goals/${goal.id}`, { method: 'PATCH', body: { reminder_time } }));
  const saveNotes = () => run(() => api(`/goals/${goal.id}`, { method: 'PATCH', body: { notes } }));
  const remove = () => confirm(`¿Eliminar la meta «${goal.name}» y todas sus cuotas?`) && run(() => api(`/goals/${goal.id}`, { method: 'DELETE' }));

  return (
    <article className="card goal">
      <header className="goal-head">
        <div>
          <h2 className="h3">{goal.name}</h2>
          <p className="muted tiny">
            {FREQUENCIES[goal.frequency]} · {goal.installments.length} cuotas · hasta {dateLabel(goal.end_date)} · aviso {goal.reminder_time.slice(0, 5)}
          </p>
          <TagList ids={goal.tags} />
        </div>
        <div className="goal-amount">
          <strong>{money(saved, currency)}</strong>
          <small className="muted">de {money(goal.target_amount, currency)}</small>
        </div>
      </header>
      <span className="bar bar-lg"><span style={{ width: `${pct}%` }} /></span>
      <p className="tiny">
        {pct >= 100 ? '¡Meta cumplida! 🎉'
          : nextDue ? <>Próxima cuota: <strong>{money(nextDue.amount, currency)}</strong> el {dateLabel(nextDue.due_date)}</> : null}
        {late > 0 && <span className="neg"> · {late} cuota(s) atrasada(s)</span>}
      </p>

      <div className="goal-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => setOpen(!open)}>{open ? 'Ocultar cuotas' : 'Ver cuotas'}</button>
        <button className="btn btn-ghost btn-sm" onClick={() => setEditing(!editing)}>{editing ? 'Cerrar' : 'Tags y notas'}</button>
        <button className="btn btn-ghost btn-sm danger" onClick={remove}>Eliminar</button>
      </div>

      {editing && (
        <div className="stack goal-edit">
          <TagPicker value={goal.tags} onChange={setTags} />
          <label className="field field-inline">
            <span>Hora del recordatorio</span>
            <input type="time" defaultValue={goal.reminder_time.slice(0, 5)} onBlur={(e) => e.target.value && setReminder(e.target.value)} />
          </label>
          <label className="field">
            <span>Notas y paso a paso</span>
            <textarea rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} onBlur={saveNotes}
              placeholder="¿Cómo vas a lograrlo? Anota el plan, los acuerdos o el detalle de la meta." />
          </label>
        </div>
      )}
      {!editing && goal.notes && <p className="notes">{goal.notes}</p>}

      {open && (
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>#</th><th>Fecha</th><th>Cuota</th><th>Estado</th><th /></tr></thead>
            <tbody>
              {goal.installments.map((i) => {
                const status = i.paid_at ? 'ok' : i.due_date < today ? 'late' : i.due_date === today ? 'today' : '';
                return (
                  <tr key={i.id} className={status}>
                    <td>{i.seq}</td>
                    <td>
                      {i.paid_at ? dateLabel(i.due_date)
                        : <input key={i.due_date} type="date" className="input-sm" defaultValue={i.due_date} onBlur={(e) => e.target.value !== i.due_date && moveDate(i, e.target.value)} />}
                    </td>
                    <td>{money(i.paid_amount ?? i.amount, currency)}</td>
                    <td>
                      {i.paid_at ? <span className="pos">Ahorrada{i.paid_by_name ? ` · ${i.paid_by_name.split(' ')[0]}` : ''}</span>
                        : status === 'late' ? <span className="neg">Atrasada</span>
                          : status === 'today' ? <strong>Hoy</strong> : <span className="muted">Pendiente</span>}
                    </td>
                    <td><button className={`btn btn-sm ${i.paid_at ? 'btn-ghost' : 'btn-primary'}`} onClick={() => togglePaid(i)}>{i.paid_at ? 'Deshacer' : 'Ya ahorré'}</button></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </article>
  );
}

export default function Savings() {
  const { board } = useBoard();
  const { data, reload } = useApi(`/boards/${board.id}/goals`);
  const [creating, setCreating] = useState(false);
  const [goal, setGoal] = useState(emptyGoal);
  const [tags, setTags] = useState([]);
  const [error, setError] = useState('');
  useBoardChange('goals', reload);

  async function create(e) {
    e.preventDefault();
    setError('');
    try {
      await api(`/boards/${board.id}/goals`, { method: 'POST', body: { ...goal, tags } });
      setCreating(false);
      setGoal(emptyGoal());
      setTags([]);
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="stack-lg">
      <div className="section-head">
        <h2 className="h2">Metas de ahorro</h2>
        <button className="btn btn-primary btn-sm" onClick={() => setCreating(true)}>+ Nueva meta</button>
      </div>
      {!data && <p className="muted">Cargando metas…</p>}
      {data && !data.goals.length && <p className="muted">Aún no hay metas en este tablero.</p>}
      {data?.goals.map((g) => <Goal key={g.id} goal={g} currency={board.currency} onChange={reload} />)}

      {creating && (
        <Modal title="Nueva meta de ahorro" onClose={() => setCreating(false)}>
          <form onSubmit={create} className="stack">
            <GoalFields goal={goal} onChange={setGoal} currency={board.currency} />
            <div className="field"><span>Tags</span><TagPicker value={tags} onChange={setTags} /></div>
            {error && <p className="error">{error}</p>}
            <div className="wizard-actions">
              <button type="button" className="btn btn-ghost" onClick={() => setCreating(false)}>Cancelar</button>
              <button className="btn btn-primary">Crear meta</button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
}
