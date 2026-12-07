import { useState } from 'react';
import { useNavigate } from 'react-router';
import { api, useApi } from '../../lib/api.js';
import { MODE_LABEL } from '../../lib/format.js';
import { useBoard } from '../Board.jsx';
import Avatar from '../../components/Avatar.jsx';

export default function Members() {
  const { board, members, online, me, reloadBoard } = useBoard();
  const navigate = useNavigate();
  const { data } = useApi('/users');
  const [pick, setPick] = useState('');
  const [name, setName] = useState(board.name);
  const isOwner = board.my_role === 'owner';
  const candidates = (data?.users || []).filter((u) => !members.some((m) => m.id === u.id));
  const onlineIds = new Set(online.map((u) => u.id));

  const run = async (fn) => { try { await fn(); await reloadBoard(); } catch (e) { alert(e.message); } };
  const add = (e) => { e.preventDefault(); if (pick) run(async () => { await api(`/boards/${board.id}/members`, { method: 'POST', body: { userId: Number(pick) } }); setPick(''); }); };
  const removeMember = (m) => {
    const self = m.id === me.id;
    if (!confirm(self ? '¿Salir de este tablero?' : `¿Quitar a ${m.name} del tablero?`)) return;
    run(async () => {
      await api(`/boards/${board.id}/members/${m.id}`, { method: 'DELETE' });
      if (self) navigate('/app');
    });
  };

  return (
    <div className="two-col">
      <section className="card">
        <h2 className="h3">Personas en este tablero</h2>
        <p className="muted tiny">Cuando dos o más trabajan a la vez, el tablero pasa a «En vivo»: se ven los punteros y las ediciones en tiempo real.</p>
        <ul className="list">
          {members.map((m) => (
            <li key={m.id}>
              <span className="member">
                <Avatar user={m} />
                <span><strong>{m.name}</strong> {m.role === 'owner' && <small className="pill">Creador</small>}<br /><small className="muted">{m.email}</small></span>
              </span>
              <span className="member-actions">
                {onlineIds.has(m.id) && <span className="live-dot" title="Conectado" />}
                {m.role !== 'owner' && (isOwner || m.id === me.id) && (
                  <button className="btn btn-ghost btn-sm danger" onClick={() => removeMember(m)}>{m.id === me.id ? 'Salir' : 'Quitar'}</button>
                )}
              </span>
            </li>
          ))}
        </ul>
        <form onSubmit={add} className="inline-form">
          <select value={pick} onChange={(e) => setPick(e.target.value)} aria-label="Usuario a anclar">
            <option value="">{candidates.length ? 'Anclar a un usuario del sistema…' : 'No hay más usuarios validados'}</option>
            {candidates.map((u) => <option key={u.id} value={u.id}>{u.name} · {u.email}</option>)}
          </select>
          <button className="btn btn-primary btn-sm" disabled={!pick}>Anclar</button>
        </form>
      </section>

      <section className="card">
        <h2 className="h3">Ajustes del tablero</h2>
        <form className="stack" onSubmit={(e) => { e.preventDefault(); run(() => api(`/boards/${board.id}`, { method: 'PATCH', body: { name } })); }}>
          <label className="field"><span>Nombre</span><input value={name} maxLength={120} onChange={(e) => setName(e.target.value)} /></label>
          <label className="field">
            <span>Tipo</span>
            <select value={board.mode} onChange={(e) => run(() => api(`/boards/${board.id}`, { method: 'PATCH', body: { mode: e.target.value } }))}>
              {Object.entries(MODE_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          </label>
          <button className="btn btn-ghost btn-sm">Guardar nombre</button>
        </form>
        {isOwner && (
          <button className="btn btn-ghost btn-sm danger" onClick={() => confirm(`¿Eliminar «${board.name}» con todas sus metas, movimientos y páginas? No se puede deshacer.`)
            && api(`/boards/${board.id}`, { method: 'DELETE' }).then(() => navigate('/app'))}>
            Eliminar tablero
          </button>
        )}
      </section>
    </div>
  );
}
