import { Link } from 'react-router';
import { useApi } from '../../lib/api.js';
import { dateLabel, money, monthLabel, timeAgo } from '../../lib/format.js';
import { useBoard, useBoardChange } from '../Board.jsx';

export default function Overview() {
  const { board } = useBoard();
  const { data, reload } = useApi(`/boards/${board.id}/summary`);
  useBoardChange(['goals', 'budget', 'pages'], reload);
  if (!data) return <p className="muted">Cargando resumen…</p>;

  const cur = board.currency;
  const { savings, actual, planned, next, pages } = data;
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
        <section className="card">
          <h2 className="h3">Páginas recientes</h2>
          <ul className="list">
            {pages.map((p) => (
              <li key={p.id}>
                <Link to={`${base}/paginas/${p.id}`}>{p.icon || '📄'} {p.title}</Link>
                <small className="muted">{timeAgo(p.updated_at)}</small>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
