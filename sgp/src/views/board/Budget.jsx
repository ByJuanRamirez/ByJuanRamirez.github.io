import { useMemo, useState } from 'react';
import { api, useApi } from '../../lib/api.js';
import { dateLabel, KIND_HINT, KIND_LABEL, money, monthLabel, shiftMonth } from '../../lib/format.js';
import { todayISO } from '../../shared/schedule.js';
import { useBoard, useBoardChange } from '../Board.jsx';
import TagPicker, { TagList } from '../../components/TagPicker.jsx';

const KINDS = ['ingreso', 'gasto', 'egreso'];

function EntryForm({ board, categories, onDone }) {
  const blank = () => ({ kind: 'gasto', category_id: '', description: '', amount: '', entry_date: todayISO(), tags: [] });
  const [e, setE] = useState(blank);
  const [error, setError] = useState('');
  const set = (k) => (ev) => setE({ ...e, [k]: ev.target.value, ...(k === 'kind' ? { category_id: '' } : {}) });

  async function submit(ev) {
    ev.preventDefault();
    setError('');
    try {
      await api(`/boards/${board.id}/entries`, { method: 'POST', body: { ...e, category_id: e.category_id || null } });
      setE({ ...blank(), kind: e.kind, entry_date: e.entry_date });
      onDone();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card entry-form" onSubmit={submit}>
      <h3 className="h3">Registrar movimiento</h3>
      <div className="seg" role="radiogroup">
        {KINDS.map((k) => (
          <label key={k} className={e.kind === k ? 'on' : ''}>
            <input type="radio" name="kind" value={k} checked={e.kind === k} onChange={set('kind')} />{KIND_LABEL[k].slice(0, -1)}
          </label>
        ))}
      </div>
      <div className="row-2">
        <label className="field"><span>Descripción</span><input required maxLength={255} value={e.description} onChange={set('description')} placeholder={KIND_HINT[e.kind]} /></label>
        <label className="field"><span>Monto</span><input required type="number" min="0" step="any" inputMode="decimal" value={e.amount} onChange={set('amount')} /></label>
      </div>
      <div className="row-2">
        <label className="field">
          <span>Categoría</span>
          <select value={e.category_id} onChange={set('category_id')}>
            <option value="">Sin categoría</option>
            {categories.filter((c) => c.kind === e.kind).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label className="field"><span>Fecha</span><input required type="date" value={e.entry_date} onChange={set('entry_date')} /></label>
      </div>
      <div className="field"><span>Tags</span><TagPicker value={e.tags} onChange={(tags) => setE({ ...e, tags })} /></div>
      {error && <p className="error">{error}</p>}
      <button className="btn btn-primary">Agregar</button>
    </form>
  );
}

function Categories({ board, categories, spent, onDone }) {
  const [draft, setDraft] = useState({ name: '', kind: 'gasto', planned_amount: '' });
  const run = async (fn) => { try { await fn(); onDone(); } catch (e) { alert(e.message); } };
  const add = (ev) => {
    ev.preventDefault();
    run(async () => {
      await api(`/boards/${board.id}/categories`, { method: 'POST', body: draft });
      setDraft({ ...draft, name: '', planned_amount: '' });
    });
  };

  return (
    <section className="card">
      <h3 className="h3">Plan mensual por categoría</h3>
      {KINDS.map((k) => {
        const list = categories.filter((c) => c.kind === k);
        if (!list.length) return null;
        return (
          <div key={k} className="cat-group">
            <p className="eyebrow">{KIND_LABEL[k]}</p>
            {list.map((c) => {
              const real = spent[c.id] || 0;
              const pct = c.planned_amount ? Math.min(100, (real / c.planned_amount) * 100) : 0;
              const over = k !== 'ingreso' && c.planned_amount > 0 && real > c.planned_amount;
              return (
                <div key={c.id} className="cat-line">
                  <div className="cat-line-top">
                    <span>{c.name}</span>
                    <span className={over ? 'neg' : ''}>
                      {money(real, board.currency)} <small className="muted">/</small>{' '}
                      <input key={c.planned_amount} className="input-inline" type="number" min="0" step="any" defaultValue={c.planned_amount}
                        aria-label={`Plan de ${c.name}`}
                        onBlur={(e) => Number(e.target.value) !== c.planned_amount && run(() => api(`/categories/${c.id}`, { method: 'PATCH', body: { planned_amount: e.target.value || 0 } }))} />
                      <button className="icon-btn icon-sm" aria-label={`Eliminar ${c.name}`}
                        onClick={() => confirm(`¿Eliminar la categoría «${c.name}»? Los movimientos quedan sin categoría.`) && run(() => api(`/categories/${c.id}`, { method: 'DELETE' }))}>×</button>
                    </span>
                  </div>
                  <span className={`bar ${over ? 'bar-over' : ''} ${k === 'ingreso' ? 'bar-in' : ''}`}><span style={{ width: `${pct}%` }} /></span>
                </div>
              );
            })}
          </div>
        );
      })}
      <form className="cat-add" onSubmit={add}>
        <select value={draft.kind} onChange={(e) => setDraft({ ...draft, kind: e.target.value })} aria-label="Tipo">
          {KINDS.map((k) => <option key={k} value={k}>{KIND_LABEL[k].slice(0, -1)}</option>)}
        </select>
        <input required placeholder="Nueva categoría" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
        <input type="number" min="0" step="any" placeholder="Plan" value={draft.planned_amount} onChange={(e) => setDraft({ ...draft, planned_amount: e.target.value })} />
        <button className="btn btn-ghost btn-sm">Agregar</button>
      </form>
    </section>
  );
}

export default function Budget() {
  const { board } = useBoard();
  const [month, setMonth] = useState(() => todayISO().slice(0, 7));
  const [filter, setFilter] = useState(null);
  const { data, reload } = useApi(`/boards/${board.id}/budget?month=${month}`);
  useBoardChange(['budget', 'tags'], reload);

  const totals = useMemo(() => {
    const t = { ingreso: 0, gasto: 0, egreso: 0 };
    const byCat = {};
    for (const e of data?.entries || []) {
      t[e.kind] += e.amount;
      if (e.category_id) byCat[e.category_id] = (byCat[e.category_id] || 0) + e.amount;
    }
    return { ...t, byCat };
  }, [data]);
  const planned = useMemo(() => {
    const p = { ingreso: 0, gasto: 0, egreso: 0 };
    for (const c of data?.categories || []) p[c.kind] += c.planned_amount;
    return p;
  }, [data]);

  const cur = board.currency;
  const balance = totals.ingreso - totals.gasto - totals.egreso;
  const entries = (data?.entries || []).filter((e) => !filter || e.tags.includes(filter));
  const remove = async (id) => { if (confirm('¿Eliminar este movimiento?')) { await api(`/entries/${id}`, { method: 'DELETE' }); reload(); } };

  return (
    <div className="stack-lg">
      <div className="section-head">
        <h2 className="h2">Presupuesto</h2>
        <div className="month-nav">
          <button className="icon-btn" onClick={() => setMonth(shiftMonth(month, -1))} aria-label="Mes anterior">‹</button>
          <strong>{monthLabel(month)}</strong>
          <button className="icon-btn" onClick={() => setMonth(shiftMonth(month, 1))} aria-label="Mes siguiente">›</button>
        </div>
      </div>

      <div className="stats">
        {KINDS.map((k) => (
          <div key={k} className="stat">
            <span className="stat-label">{KIND_LABEL[k]}</span>
            <strong className={k === 'ingreso' ? 'pos' : 'neg'}>{money(totals[k], cur)}</strong>
            <small className="muted">Plan {money(planned[k], cur)}</small>
          </div>
        ))}
        <div className="stat">
          <span className="stat-label">Balance</span>
          <strong className={balance >= 0 ? 'pos' : 'neg'}>{money(balance, cur)}</strong>
          <small className="muted">Plan {money(planned.ingreso - planned.gasto - planned.egreso, cur)}</small>
        </div>
      </div>

      {data && (
        <div className="two-col">
          <div className="stack-lg">
            <EntryForm board={board} categories={data.categories} onDone={reload} />
            <Categories board={board} categories={data.categories} spent={totals.byCat} onDone={reload} />
          </div>
          <section className="card">
            <div className="section-head">
              <h3 className="h3">Movimientos</h3>
              {filter && <button className="btn btn-ghost btn-sm" onClick={() => setFilter(null)}>Quitar filtro</button>}
            </div>
            {!entries.length && <p className="muted">Sin movimientos en {monthLabel(month)}.</p>}
            <ul className="entries">
              {entries.map((e) => {
                const cat = data.categories.find((c) => c.id === e.category_id);
                return (
                  <li key={e.id}>
                    <div>
                      <strong>{e.description}</strong>
                      <small className="muted">{dateLabel(e.entry_date, { day: 'numeric', month: 'short' })} · {cat?.name || KIND_LABEL[e.kind].slice(0, -1)} · {e.created_by_name.split(' ')[0]}</small>
                      <span onClick={(ev) => { const id = Number(ev.target.dataset.tag); if (id) setFilter(id); }}>
                        <TagList ids={e.tags} />
                      </span>
                    </div>
                    <span className={e.kind === 'ingreso' ? 'pos' : 'neg'}>{e.kind === 'ingreso' ? '+' : '−'}{money(e.amount, cur)}</span>
                    <button className="icon-btn icon-sm" aria-label="Eliminar" onClick={() => remove(e.id)}>×</button>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
