// Tags del tablero: se marcan o se crean al vuelo
import { useState } from 'react';
import { api } from '../lib/api.js';
import { useBoard } from '../views/Board.jsx';

const COLORS = ['#1f5eff', '#00b3d6', '#0d8a5f', '#b26a00', '#d6336c', '#7c3aed', '#e8590c', '#2b8a3e'];

export function TagList({ ids = [] }) {
  const { tags } = useBoard();
  const list = tags.filter((t) => ids.includes(t.id));
  if (!list.length) return null;
  return (
    <span className="tag-list">
      {list.map((t) => <span key={t.id} data-tag={t.id} className="tag" style={{ '--c': t.color }}>{t.name}</span>)}
    </span>
  );
}

export default function TagPicker({ value = [], onChange }) {
  const { board, tags, reloadBoard } = useBoard();
  const [name, setName] = useState('');

  const toggle = (id) => onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);

  async function create(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const { tag } = await api(`/boards/${board.id}/tags`, {
      method: 'POST', body: { name: name.trim(), color: COLORS[tags.length % COLORS.length] },
    });
    setName('');
    await reloadBoard();
    if (!value.includes(tag.id)) onChange([...value, tag.id]);
  }

  return (
    <div className="tag-picker">
      {tags.map((t) => (
        <button type="button" key={t.id} className={`tag tag-btn ${value.includes(t.id) ? 'on' : ''}`} style={{ '--c': t.color }}
          onClick={() => toggle(t.id)} aria-pressed={value.includes(t.id)}>
          {t.name}
        </button>
      ))}
      <span className="tag-new">
        <input placeholder="+ tag" value={name} maxLength={60} onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') create(e); }} />
      </span>
    </div>
  );
}
