// Nota opcional de un registro: se muestra si existe y se edita en el lugar
import { useState } from 'react';

export default function Note({ value, onSave, label = 'nota' }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(value || '');
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    try {
      await onSave(text.trim());
      setEditing(false);
    } finally {
      setBusy(false);
    }
  }

  if (editing) {
    return (
      <div className="note-edit">
        <textarea autoFocus rows={2} maxLength={2000} value={text} placeholder={`Escribe una ${label}…`}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Escape') setEditing(false); if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) save(); }} />
        <span className="note-actions">
          <button type="button" className="btn btn-primary btn-sm" disabled={busy} onClick={save}>Guardar</button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setText(value || ''); setEditing(false); }}>Cancelar</button>
        </span>
      </div>
    );
  }
  return value
    ? <button type="button" className="note-text" title="Editar nota" onClick={() => { setText(value); setEditing(true); }}>{value}</button>
    : <button type="button" className="note-add" onClick={() => { setText(''); setEditing(true); }}>+ {label}</button>;
}
