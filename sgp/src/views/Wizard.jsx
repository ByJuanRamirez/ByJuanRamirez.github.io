import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { api, useApi } from '../lib/api.js';
import { KIND_HINT, KIND_LABEL, money } from '../lib/format.js';
import { useSession } from '../App.jsx';
import Avatar from '../components/Avatar.jsx';
import GoalFields, { emptyGoal } from '../components/GoalFields.jsx';

const CURRENCIES = ['COP', 'USD', 'EUR', 'MXN', 'ARS', 'CLP', 'PEN'];
const SUGGESTED = {
  ingreso: [{ name: 'Salario', planned_amount: '' }],
  gasto: [{ name: 'Mercado', planned_amount: '' }, { name: 'Transporte', planned_amount: '' }, { name: 'Ocio', planned_amount: '' }],
  egreso: [{ name: 'Arriendo', planned_amount: '' }, { name: 'Servicios', planned_amount: '' }, { name: 'Deudas', planned_amount: '' }],
};

function CategoryRows({ kind, rows, onChange, currency }) {
  const update = (i, k, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  const total = rows.reduce((s, r) => s + (Number(r.planned_amount) || 0), 0);
  return (
    <fieldset className="cat-block">
      <legend>{KIND_LABEL[kind]} <small className="muted">{KIND_HINT[kind]}</small></legend>
      {rows.map((r, i) => (
        <div className="cat-row" key={i}>
          <input placeholder="Nombre" value={r.name} onChange={(e) => update(i, 'name', e.target.value)} />
          <input type="number" min="0" step="any" inputMode="decimal" placeholder="Monto mensual" value={r.planned_amount}
            onChange={(e) => update(i, 'planned_amount', e.target.value)} />
          <button type="button" className="icon-btn" aria-label="Quitar" onClick={() => onChange(rows.filter((_, j) => j !== i))}>×</button>
        </div>
      ))}
      <div className="cat-foot">
        <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange([...rows, { name: '', planned_amount: '' }])}>+ Agregar</button>
        <span className="muted tiny">Total: {money(total, currency)}</span>
      </div>
    </fieldset>
  );
}

export default function Wizard() {
  const { user } = useSession();
  const navigate = useNavigate();
  const { data: usersData } = useApi('/users');
  const others = useMemo(() => (usersData?.users || []).filter((u) => u.id !== user.id), [usersData, user.id]);

  const [step, setStep] = useState('nombre');
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('COP');
  const [memberIds, setMemberIds] = useState([]);
  const [mode, setMode] = useState('');
  const [goal, setGoal] = useState(emptyGoal);
  const [cats, setCats] = useState(SUGGESTED);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Si eres la única persona del sistema, el paso de usuarios se salta (se pueden anclar después)
  const steps = useMemo(() => [
    'nombre',
    ...(others.length ? ['usuarios'] : []),
    'tipo',
    ...(mode && mode !== 'presupuesto' ? ['ahorro'] : []),
    ...(mode && mode !== 'ahorro' ? ['presupuesto'] : []),
    'confirmar',
  ], [others.length, mode]);
  const index = steps.indexOf(step);

  useEffect(() => { if (index < 0) setStep('nombre'); }, [index]);

  const next = () => setStep(steps[Math.min(index + 1, steps.length - 1)]);
  const back = () => (index > 0 ? setStep(steps[index - 1]) : navigate('/app'));

  function onNext(e) {
    e.preventDefault();
    setError('');
    if (step === 'tipo' && !mode) return setError('Elige un tipo de tablero');
    next();
  }

  async function create() {
    setBusy(true);
    setError('');
    try {
      const categories = Object.entries(cats).flatMap(([kind, rows]) =>
        rows.filter((r) => r.name.trim()).map((r) => ({ ...r, kind, planned_amount: Number(r.planned_amount) || 0 })));
      const { id } = await api('/boards', {
        method: 'POST',
        body: { name, currency, mode, memberIds, savings: mode !== 'presupuesto' ? goal : undefined, categories },
      });
      navigate(`/app/tableros/${id}`, { replace: true });
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const toggleMember = (id) => setMemberIds((ids) => (ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]));

  return (
    <main className="page page-narrow">
      <ol className="steps" aria-label="Pasos">
        {steps.map((s, i) => <li key={s} className={i === index ? 'on' : i < index ? 'done' : ''}>{s}</li>)}
      </ol>

      <form className="card wizard" onSubmit={onNext}>
        {step === 'nombre' && (
          <>
            <h1>Crear tablero de trabajo</h1>
            <p className="muted">Un tablero agrupa metas, presupuesto, páginas y las personas que trabajan en él.</p>
            <label className="field">
              <span>Nombre del tablero</span>
              <input autoFocus required maxLength={120} placeholder="Ej. Hogar 2027, Mis finanzas…" value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="field">
              <span>Moneda</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
          </>
        )}

        {step === 'usuarios' && (
          <>
            <h1>¿Quiénes trabajan en este tablero?</h1>
            <p className="muted">Solo aparecen usuarios validados del sistema. Si lo dejas personal, podrás anclar a otras personas después.</p>
            <div className="pick-list">
              {others.map((u) => (
                <label key={u.id} className={`pick ${memberIds.includes(u.id) ? 'on' : ''}`}>
                  <input type="checkbox" checked={memberIds.includes(u.id)} onChange={() => toggleMember(u.id)} />
                  <Avatar user={u} />
                  <span><strong>{u.name}</strong><small className="muted">{u.email}</small></span>
                </label>
              ))}
            </div>
          </>
        )}

        {step === 'tipo' && (
          <>
            <h1>¿Qué vas a gestionar?</h1>
            <div className="choice-grid">
              {[
                ['ahorro', 'Ahorro', 'Una meta, un plazo y cuotas con recordatorios en tu celular.'],
                ['presupuesto', 'Presupuesto', 'Ingresos, gastos y egresos del mes, planeado contra real.'],
                ['ambos', 'Ambos', 'Ahorra para una meta mientras controlas el presupuesto.'],
              ].map(([k, title, desc]) => (
                <label key={k} className={`choice ${mode === k ? 'on' : ''}`}>
                  <input type="radio" name="mode" value={k} checked={mode === k} onChange={() => setMode(k)} />
                  <strong>{title}</strong>
                  <span className="muted">{desc}</span>
                </label>
              ))}
            </div>
          </>
        )}

        {step === 'ahorro' && (
          <>
            <h1>Tu meta de ahorro</h1>
            <p className="muted">Define cuánto, hasta cuándo y cada cuánto. Activa las notificaciones en «Mi cuenta» para recibir los recordatorios.</p>
            <GoalFields goal={goal} onChange={setGoal} currency={currency} />
          </>
        )}

        {step === 'presupuesto' && (
          <>
            <h1>Tu presupuesto mensual</h1>
            <p className="muted">Planea cuánto entra y cuánto sale cada mes. Luego registras los movimientos reales.</p>
            {['ingreso', 'gasto', 'egreso'].map((k) => (
              <CategoryRows key={k} kind={k} rows={cats[k]} currency={currency} onChange={(rows) => setCats({ ...cats, [k]: rows })} />
            ))}
          </>
        )}

        {step === 'confirmar' && (
          <>
            <h1>Todo listo</h1>
            <dl className="summary">
              <dt>Tablero</dt><dd>{name} · {currency}</dd>
              <dt>Personas</dt><dd>{[user, ...others.filter((u) => memberIds.includes(u.id))].map((u) => u.name).join(', ')}</dd>
              <dt>Tipo</dt><dd>{mode === 'ambos' ? 'Ahorro y presupuesto' : mode === 'ahorro' ? 'Ahorro' : 'Presupuesto'}</dd>
              {mode !== 'presupuesto' && <><dt>Meta</dt><dd>{goal.name} · {money(goal.target_amount, currency)} hasta {goal.end_date}</dd></>}
            </dl>
          </>
        )}

        {error && <p className="error" role="alert">{error}</p>}

        <div className="wizard-actions">
          <button type="button" className="btn btn-ghost" onClick={back}>{index === 0 ? 'Cancelar' : 'Atrás'}</button>
          {step === 'confirmar'
            ? <button type="button" className="btn btn-primary" disabled={busy} onClick={create}>{busy ? 'Creando…' : 'Crear tablero'}</button>
            : <button className="btn btn-primary">Continuar</button>}
        </div>
      </form>
      <p className="tiny muted center"><Link to="/app">Volver a tableros</Link></p>
    </main>
  );
}
