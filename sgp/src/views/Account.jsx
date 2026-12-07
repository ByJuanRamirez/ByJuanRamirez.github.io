import { useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { currentSubscription, disablePush, enablePush, pushSupported } from '../lib/push.js';
import { useSession } from '../App.jsx';

const COLORS = ['#1f5eff', '#00b3d6', '#0d8a5f', '#b26a00', '#d6336c', '#7c3aed', '#e8590c', '#2b8a3e'];

function PushCard() {
  const [state, setState] = useState('cargando');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (!pushSupported()) return setState('no-soportado');
    currentSubscription().then((s) => setState(s ? 'activo' : 'inactivo'));
  }, []);

  async function toggle() {
    setMsg('');
    try {
      if (state === 'activo') { await disablePush(); setState('inactivo'); }
      else { await enablePush(); setState('activo'); setMsg('Listo: recibirás los recordatorios de tus cuotas en este dispositivo.'); }
    } catch (err) {
      setMsg(err.message);
    }
  }

  return (
    <section className="card stack">
      <h2 className="h3">Recordatorios de ahorro</h2>
      <p className="muted">El SGP te avisa en la fecha de cada cuota, a la hora que elegiste en la meta, aunque tengas la app cerrada. Actívalo en cada dispositivo donde quieras recibirlos.</p>
      {state === 'no-soportado'
        ? <p className="muted tiny">Este navegador no admite notificaciones push. En iPhone o iPad, abre el SGP en Safari, toca «Compartir → Agregar a inicio» y actívalas desde la app instalada.</p>
        : (
          <div className="inline-form">
            <button className={`btn ${state === 'activo' ? 'btn-ghost' : 'btn-primary'}`} onClick={toggle} disabled={state === 'cargando'}>
              {state === 'activo' ? 'Desactivar en este dispositivo' : 'Activar notificaciones'}
            </button>
            {state === 'activo' && <button className="btn btn-ghost" onClick={() => api('/push/test', { method: 'POST' })}>Enviar prueba</button>}
          </div>
        )}
      {msg && <p className="tiny">{msg}</p>}
    </section>
  );
}

export default function Account() {
  const { user, setUser } = useSession();
  const [name, setName] = useState(user.name);
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [msg, setMsg] = useState({});

  const save = async (body, ok) => {
    try {
      const res = await api('/auth/me', { method: 'PATCH', body });
      setUser(res.user);
      setMsg({ ok });
    } catch (err) {
      setMsg({ error: err.message });
    }
  };

  return (
    <main className="page page-narrow stack-lg">
      <div>
        <p className="eyebrow">Mi cuenta</p>
        <h1>{user.name}</h1>
        <p className="muted">{user.email} · {user.role === 'admin' ? 'Administrador' : 'Usuario'}</p>
      </div>
      <PushCard />
      <form className="card stack" onSubmit={(e) => { e.preventDefault(); save({ name }, 'Nombre actualizado'); }}>
        <h2 className="h3">Perfil</h2>
        <label className="field"><span>Nombre</span><input required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <div className="field">
          <span>Color de tu puntero</span>
          <div className="swatches">
            {COLORS.map((c) => (
              <button type="button" key={c} className={`swatch ${user.color === c ? 'on' : ''}`} style={{ background: c }}
                aria-label={`Color ${c}`} onClick={() => save({ color: c }, 'Color actualizado')} />
            ))}
          </div>
        </div>
        <button className="btn btn-ghost btn-sm">Guardar</button>
      </form>
      <form className="card stack" onSubmit={(e) => { e.preventDefault(); save(pw, 'Contraseña actualizada').then(() => setPw({ currentPassword: '', newPassword: '' })); }}>
        <h2 className="h3">Cambiar contraseña</h2>
        <label className="field"><span>Contraseña actual</span><input required type="password" autoComplete="current-password" value={pw.currentPassword} onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} /></label>
        <label className="field"><span>Nueva contraseña</span><input required minLength={8} type="password" autoComplete="new-password" value={pw.newPassword} onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} /></label>
        <button className="btn btn-ghost btn-sm">Cambiar</button>
      </form>
      {msg.error && <p className="error">{msg.error}</p>}
      {msg.ok && <p className="ok">{msg.ok}</p>}
    </main>
  );
}
