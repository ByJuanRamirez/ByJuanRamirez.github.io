import { useState } from 'react';
import { Navigate, useSearchParams } from 'react-router';
import { api } from '../lib/api.js';
import { useSession } from '../App.jsx';

export default function Login() {
  const { user, setUser } = useSession();
  const [params] = useSearchParams();
  const next = params.get('next');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const res = await api('/auth/login', { method: 'POST', body: form });
      setUser(res.user);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  // Solo rutas internas del SGP, para no abrir una redirección a otro sitio
  if (user) return <Navigate to={next && /^\/app(\/|$)/.test(next) ? next : '/app'} replace />;

  return (
    <main className="login">
      <section className="login-card">
        <a className="brand brand-lg" href="/">SGP<span className="brand-dot" /></a>
        <h1>Sistema de Gestión Personal</h1>
        <p className="muted">Ahorro y presupuesto, en solitario o en equipo. El acceso lo entrega un administrador.</p>
        <form onSubmit={submit} className="stack">
          <label className="field">
            <span>Correo</span>
            <input type="email" autoComplete="username" required value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="field">
            <span>Contraseña</span>
            <input type="password" autoComplete="current-password" required value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {error && <p className="error" role="alert">{error}</p>}
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Entrando…' : 'Iniciar sesión'}</button>
        </form>
        <p className="tiny muted">¿No tienes acceso? Pídeselo a quien administra el sistema.</p>
      </section>
    </main>
  );
}
