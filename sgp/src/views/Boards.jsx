import { Link } from 'react-router';
import { useApi } from '../lib/api.js';
import { MODE_LABEL, timeAgo } from '../lib/format.js';
import { useSession } from '../App.jsx';

export default function Boards() {
  const { user } = useSession();
  const { data, loading, error } = useApi('/boards');

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Hola, {user.name.split(' ')[0]}</p>
          <h1>Tus tableros</h1>
        </div>
        <Link to="/app/nuevo" className="btn btn-primary">+ Crear tablero</Link>
      </div>

      {loading && !data && <p className="muted">Cargando tableros…</p>}
      {error && <p className="error">{error.message}</p>}

      {data && !data.boards.length && (
        <section className="empty">
          <h2>Empieza con tu primer tablero</h2>
          <p className="muted">Un tablero reúne una meta de ahorro, un presupuesto o ambos. Puedes trabajarlo solo o anclar a otras personas del sistema.</p>
          <Link to="/app/nuevo" className="btn btn-primary">Crear tablero de trabajo</Link>
        </section>
      )}

      <div className="grid-cards">
        {data?.boards.map((b) => (
          <Link key={b.id} to={`/app/tableros/${b.id}`} className="card board-card">
            <span className={`pill pill-${b.mode}`}>{MODE_LABEL[b.mode]}</span>
            <h2>{b.name}</h2>
            <p className="muted tiny">
              {b.members > 1 ? `${b.members} personas · compartido` : 'Personal'} · {b.currency} · {timeAgo(b.updated_at)}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
