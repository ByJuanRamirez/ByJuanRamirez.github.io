// Punteros de las demás personas conectadas al tablero, al estilo Figma
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { getSocket } from '../lib/socket.js';

export default function Cursors({ canvasRef, active }) {
  const [cursors, setCursors] = useState({});
  const { pathname } = useLocation();

  // Enviar mi puntero (máx. ~20 por segundo), relativo al lienzo del tablero
  useEffect(() => {
    if (!active) return;
    const el = canvasRef.current;
    const socket = getSocket();
    let last = 0;
    const onMove = (e) => {
      const now = performance.now();
      if (now - last < 50) return;
      last = now;
      const r = el.getBoundingClientRect();
      socket.emit('cursor', { x: (e.clientX - r.left) / r.width, y: e.clientY - r.top, path: window.location.pathname });
    };
    el.addEventListener('pointermove', onMove);
    return () => el.removeEventListener('pointermove', onMove);
  }, [active, canvasRef]);

  // Recibir los punteros de los demás
  useEffect(() => {
    const socket = getSocket();
    const onCursor = (c) => setCursors((all) => ({ ...all, [c.socketId]: { ...c, at: Date.now() } }));
    const onLeave = ({ socketId }) => setCursors((all) => {
      const { [socketId]: _gone, ...rest } = all;
      return rest;
    });
    socket.on('cursor', onCursor);
    socket.on('cursor:leave', onLeave);
    const sweep = setInterval(() => setCursors((all) => Object.fromEntries(
      Object.entries(all).filter(([, c]) => Date.now() - c.at < 15000))), 3000);
    return () => {
      socket.off('cursor', onCursor);
      socket.off('cursor:leave', onLeave);
      clearInterval(sweep);
    };
  }, []);

  if (!active) return null;
  return (
    <div className="cursor-layer" aria-hidden="true">
      {Object.values(cursors).filter((c) => c.path === pathname).map((c) => (
        <div key={c.socketId} className={`cursor ${Date.now() - c.at > 5000 ? 'idle' : ''}`}
          style={{ left: `${c.x * 100}%`, top: c.y, '--c': c.user.color }}>
          <svg width="18" height="18" viewBox="0 0 18 18"><path d="M1 1l6.2 15.5 2.3-6.2 6.2-2.3z" fill="var(--c)" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg>
          <span>{c.user.name.split(' ')[0]}</span>
        </div>
      ))}
    </div>
  );
}
