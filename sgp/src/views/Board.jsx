import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router';
import { useApi } from '../lib/api.js';
import { getSocket } from '../lib/socket.js';
import { MODE_LABEL } from '../lib/format.js';
import { useSession } from '../App.jsx';
import Avatar from '../components/Avatar.jsx';
import Cursors from '../components/Cursors.jsx';
import Overview from './board/Overview.jsx';
import Savings from './board/Savings.jsx';
import Budget from './board/Budget.jsx';
import Pages from './board/Pages.jsx';
import Members from './board/Members.jsx';

const BoardContext = createContext(null);
export const useBoard = () => useContext(BoardContext);

/** Ejecuta fn cuando otro miembro (o yo en otra pestaña) cambia algo del alcance indicado. */
export function useBoardChange(scopes, fn) {
  const { subscribe } = useBoard();
  const ref = useRef(fn);
  ref.current = fn;
  const key = [].concat(scopes).join(',');
  useEffect(() => subscribe((evt) => { if (key.split(',').includes(evt.scope)) ref.current(evt); }), [subscribe, key]);
}

export default function Board() {
  const { boardId } = useParams();
  const { user } = useSession();
  const navigate = useNavigate();
  const location = useLocation();
  const { data, error, reload } = useApi(`/boards/${boardId}`);
  const [online, setOnline] = useState([]);
  const listeners = useRef(new Set());
  const canvasRef = useRef(null);

  const subscribe = useCallback((fn) => {
    listeners.current.add(fn);
    return () => listeners.current.delete(fn);
  }, []);

  // Sala del tablero: presencia, cambios y reconexión
  useEffect(() => {
    const socket = getSocket();
    const join = () => socket.emit('board:join', { boardId: Number(boardId), path: window.location.pathname });
    const onPresence = (p) => { if (p.boardId === Number(boardId)) setOnline(p.users); };
    const onChanged = (evt) => {
      if (evt.boardId !== Number(boardId)) return;
      if (evt.scope === 'deleted') return navigate('/app', { replace: true });
      if (evt.scope === 'board' || evt.scope === 'tags') reload();
      listeners.current.forEach((fn) => fn(evt));
    };
    join();
    socket.on('connect', join);
    socket.on('presence', onPresence);
    socket.on('changed', onChanged);
    return () => {
      socket.emit('board:leave');
      socket.off('connect', join);
      socket.off('presence', onPresence);
      socket.off('changed', onChanged);
    };
  }, [boardId, navigate, reload]);

  useEffect(() => {
    getSocket().emit('board:path', { path: location.pathname });
  }, [location.pathname]);

  if (error) return <main className="page"><p className="error">{error.message}</p></main>;
  if (!data) return <main className="page"><p className="muted">Cargando tablero…</p></main>;

  const { board, members, tags } = data;
  const live = online.length >= 2;
  const base = `/app/tableros/${board.id}`;
  const tabs = [
    ['', 'Resumen'],
    ...(board.mode !== 'presupuesto' ? [['ahorro', 'Ahorro']] : []),
    ...(board.mode !== 'ahorro' ? [['presupuesto', 'Presupuesto']] : []),
    ['paginas', 'Páginas'],
    ['miembros', `Miembros (${members.length})`],
  ];
  const ctx = { board, members, tags, reloadBoard: reload, subscribe, online, me: user, canvasRef };

  return (
    <BoardContext.Provider value={ctx}>
      <main className="page page-board">
        <div className="board-head">
          <div>
            <p className="eyebrow">{MODE_LABEL[board.mode]} · {board.currency}</p>
            <h1>{board.name}</h1>
          </div>
          <div className="presence" aria-live="polite">
            {live && <span className="live-badge"><span className="live-dot" />En vivo</span>}
            <div className="avatar-stack">
              {online.map((u) => <Avatar key={u.id} user={u} ring size={30} />)}
            </div>
          </div>
        </div>

        <nav className="tabs">
          {tabs.map(([path, label]) => (
            <NavLink key={path} to={path ? `${base}/${path}` : base} end={!path}>{label}</NavLink>
          ))}
        </nav>

        <div className="board-canvas" ref={canvasRef}>
          <Routes>
            <Route index element={<Overview />} />
            <Route path="ahorro" element={<Savings />} />
            <Route path="presupuesto" element={<Budget />} />
            <Route path="paginas" element={<Pages />} />
            <Route path="paginas/:pageId" element={<Pages />} />
            <Route path="miembros" element={<Members />} />
          </Routes>
          <Cursors canvasRef={canvasRef} active={live} />
        </div>
      </main>
    </BoardContext.Provider>
  );
}
