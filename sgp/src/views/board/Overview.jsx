import { Link } from 'react-router';
import { useApi } from '../../lib/api.js';
import { dateLabel, KIND_LABEL, money, monthLabel } from '../../lib/format.js';
import { useBoard, useBoardChange } from '../Board.jsx';

export default function Overview() {
  const { board } = useBoard();
  const { data, reload } = useApi(`/boards/${board.id}/summary`);
  useBoardChange(['goals', 'budget'], reload);
  if (!data) return <p className="muted">Cargando resumen…</p>;

  const cur = board.currency;
  const { savings, actual, planned, next, recent } = data;
  const pct = savings.target ? Math.min(100, (savings.saved / savings.target) * 100) : 0;
  const balance = actual.ingreso - actual.gasto - actual.egreso;
  const base = `/app/tableros/${board.id}`;

  return (
    <div className="stack-lg">
      <div className="stats">
        {board.mode !== 'presupuesto' && (
          <Link to={`${base}/ahorro`} className="stat">
            <span className="stat-label">Ahorrado</span>
            <strong>{money(savings.saved, cur)}</strong>
            <span className="bar"><span style={{ width: `${pct}%` }} /></span>
            <small className="muted">{pct.toFixed(0)} % de {money(savings.target, cur)} · {savings.goals} meta(s)</small>
          </Link>
        )}
        {board.mode !== 'ahorro' && (
          <>
            <Link to={`${base}/presupuesto`} className="stat">
              <span className="stat-label">Ingresos · {monthLabel(data.month)}</span>
              <strong className="pos">{money(actual.ingreso, cur)}</strong>
              <small className="muted">Planeado {money(planned.ingreso, cur)}</small>
            </Link>
            <Link to={`${base}/presupuesto`} className="stat">
              <span className="stat-label">Gastos + egresos</span>
              <strong className="neg">{money(actual.gasto + actual.egreso, cur)}</strong>
              <small className="muted">Planeado {money(planned.gasto + planned.egreso, cur)}</small>
            </Link>
            <Link to={`${base}/presupuesto`} className="stat">
              <span className="stat-label">Balance del mes</span>
              <strong className={balance >= 0 ? 'pos' : 'neg'}>{money(balance, cur)}</strong>
            </Link>
          </>
        )}
      </div>

      <div className="two-col">
        {board.mode !== 'presupuesto' && (
          <section className="card">
            <h2 className="h3">Próximas cuotas</h2>
            {!next.length && <p className="muted">No hay cuotas pendientes. 🎉</p>}
            <ul className="list">
              {next.map((i) => (
                <li key={i.id}>
                  <span><strong>{i.goal}</strong> <small className="muted">cuota {i.seq}</small></span>
                  <span>{money(i.amount, cur)} <small className="muted">· {dateLabel(i.due_date)}</small></span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {board.mode !== 'ahorro' && (
          <section className="card">
            <h2 className="h3">Últimos movimientos</h2>
            {!recent.length && <p className="muted">Aún no hay movimientos.</p>}
            <ul className="list">
              {recent.map((e) => (
                <li key={e.id}>
                  <span className="entry-main">
                    <strong>{e.description}</strong>
                    <small className="muted">{dateLabel(e.entry_date, { day: 'numeric', month: 'short' })} · {KIND_LABEL[e.kind].slice(0, -1)} · {e.created_by_name.split(' ')[0]}</small>
                    {e.note && <small className="note-inline">{e.note}</small>}
                  </span>
                  <span className={e.kind === 'ingreso' ? 'pos' : 'neg'}>{e.kind === 'ingreso' ? '+' : '−'}{money(e.amount, cur)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
