import { useState } from 'react';
import { api, useApi } from '../lib/api.js';
import { dateLabel } from '../lib/format.js';
import { useSession } from '../App.jsx';
import Avatar from '../components/Avatar.jsx';

export default function Admin() {
  const { user: me } = useSession();
  const { data, reload } = useApi('/admin/users');
  const blank = { email: '', name: '', password: '', role: 'user' };
  const [form, setForm] = useState(blank);
  const [msg, setMsg] = useState({});
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function create(e) {
    e.preventDefault();
    try {
      const { user } = await api('/admin/users', { method: 'POST', body: form });
      setForm(blank);
      setMsg({ ok: `Usuario ${user.email} creado. Compártele su contraseña por un canal seguro.` });
      reload();
    } catch (err) {
      setMsg({ error: err.message });
    }
  }
  const patch = async (u, body) => {
    try { await api(`/admin/users/${u.id}`, { method: 'PATCH', body }); reload(); } catch (err) { alert(err.message); }
  };
  const resetPassword = (u) => {
    const password = prompt(`Nueva contraseña para ${u.name} (mín. 8 caracteres):`);
    if (password) patch(u, { password }).then(() => setMsg({ ok: `Contraseña de ${u.email} actualizada; sus sesiones abiertas se cerraron.` }));
  };

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Administración</p>
          <h1>Usuarios del sistema</h1>
          <p className="muted">No hay registro abierto: solo las personas que crees aquí pueden entrar y ser ancladas a tableros.</p>
        </div>
      </div>
      <div className="two-col two-col-wide">
        <section className="card">
          <div className="table-wrap">
            <table className="table">
              <thead><tr><th>Usuario</th><th>Rol</th><th>Estado</th><th>Alta</th><th /></tr></thead>
              <tbody>
                {data?.users.map((u) => (
                  <tr key={u.id} className={u.active ? '' : 'off'}>
                    <td><span className="member"><Avatar user={u} /><span><strong>{u.name}</strong><br /><small className="muted">{u.email}</small></span></span></td>
                    <td>
                      <select value={u.role} disabled={u.id === me.id} onChange={(e) => patch(u, { role: e.target.value })} aria-label="Rol">
                        <option value="user">Usuario</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>{u.active ? <span className="pos">Activo</span> : <span className="muted">Desactivado</span>}</td>
                    <td className="tiny muted">{dateLabel(u.created_at)}</td>
                    <td className="nowrap">
                      <button className="btn btn-ghost btn-sm" onClick={() => resetPassword(u)}>Contraseña</button>
                      {u.id !== me.id && (
                        <button className={`btn btn-ghost btn-sm ${u.active ? 'danger' : ''}`} onClick={() => patch(u, { active: !u.active })}>
                          {u.active ? 'Desactivar' : 'Activar'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <form className="card stack" onSubmit={create}>
          <h2 className="h3">Crear usuario</h2>
          <label className="field"><span>Nombre</span><input required maxLength={120} value={form.name} onChange={set('name')} /></label>
          <label className="field"><span>Correo</span><input required type="email" value={form.email} onChange={set('email')} /></label>
          <label className="field"><span>Contraseña inicial</span><input required minLength={8} type="text" autoComplete="new-password" value={form.password} onChange={set('password')} /></label>
          <label className="field">
            <span>Rol</span>
            <select value={form.role} onChange={set('role')}><option value="user">Usuario</option><option value="admin">Administrador</option></select>
          </label>
          {msg.error && <p className="error">{msg.error}</p>}
          {msg.ok && <p className="ok">{msg.ok}</p>}
          <button className="btn btn-primary">Crear usuario</button>
        </form>
      </div>
    </main>
  );
}
