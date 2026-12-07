import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { api, useApi } from '../lib/api.js';
import { getSocket } from '../lib/socket.js';
import { timeAgo } from '../lib/format.js';
import { useSession } from '../App.jsx';
import Avatar from './Avatar.jsx';

function ThemeToggle() {
  function toggle() {
    const d = document.documentElement;
    const next = d.dataset.theme === 'dark' ? 'light' : 'dark';
    d.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch { /* modo privado */ }
  }
  return (
    <button className="icon-btn" onClick={toggle} aria-label="Cambiar tema" title="Cambiar tema">
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.39 5.39 0 0 1-4.4 2.26 5.4 5.4 0 0 1-3.14-9.8A8.7 8.7 0 0 0 12 3z" /></svg>
    </button>
  );
}

function Notifications() {
  const { data, reload } = useApi('/notifications');
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const socket = getSocket();
    const onNote = (n) => {
      reload();
      setToast(n);
      setTimeout(() => setToast(null), 6000);
    };
    socket.on('notification', onNote);
    return () => socket.off('notification', onNote);
  }, [reload]);

  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  async function toggle() {
    setOpen(!open);
    if (!open && data?.unread) {
      await api('/notifications/read', { method: 'POST' });
      reload();
    }
  }

  return (
    <div className="menu-wrap" ref={ref}>
      <button className="icon-btn" onClick={toggle} aria-label="Notificaciones" title="Notificaciones">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1z" /></svg>
        {data?.unread > 0 && <span className="badge-dot">{data.unread}</span>}
      </button>
      {open && (
        <div className="menu menu-wide">
          <p className="menu-title">Notificaciones</p>
          {!data?.notifications?.length && <p className="muted tiny pad">Sin notificaciones por ahora.</p>}
          {data?.notifications?.map((n) => (
            <Link key={n.id} to={n.url || '/app'} className={`note ${n.read_at ? '' : 'unread'}`} onClick={() => setOpen(false)}>
              <strong>{n.title}</strong>
              <span>{n.body}</span>
              <small className="muted">{timeAgo(n.created_at)}</small>
            </Link>
          ))}
        </div>
      )}
      {toast && (
        <Link to={toast.url || '/app'} className="toast" onClick={() => setToast(null)}>
          <strong>{toast.title}</strong>
          <span>{toast.body}</span>
        </Link>
      )}
    </div>
  );
}

function UserMenu() {
  const { user, setUser } = useSession();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  async function logout() {
    await api('/auth/logout', { method: 'POST' });
    getSocket()?.disconnect();
    setUser(null);
    navigate('/login', { replace: true });
  }

  return (
    <div className="menu-wrap" ref={ref}>
      <button className="user-chip" onClick={() => setOpen(!open)} aria-haspopup="menu">
        <Avatar user={user} />
        <span className="hide-sm">{user.name.split(' ')[0]}</span>
      </button>
      {open && (
        <div className="menu" role="menu">
          <p className="menu-title">{user.email}</p>
          <Link to="/app/cuenta" onClick={() => setOpen(false)}>Mi cuenta y avisos</Link>
          {user.role === 'admin' && <Link to="/app/admin" onClick={() => setOpen(false)}>Administrar usuarios</Link>}
          <button onClick={logout}>Cerrar sesión</button>
        </div>
      )}
    </div>
  );
}

export default function Layout() {
  const { user } = useSession();
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/app" className="brand">SGP<span className="brand-dot" /></Link>
        <nav className="topnav">
          <NavLink to="/app" end>Tableros</NavLink>
          {user.role === 'admin' && <NavLink to="/app/admin">Usuarios</NavLink>}
        </nav>
        <div className="topbar-actions">
          <ThemeToggle />
          <Notifications />
          <UserMenu />
        </div>
      </header>
      <Outlet />
    </div>
  );
}
