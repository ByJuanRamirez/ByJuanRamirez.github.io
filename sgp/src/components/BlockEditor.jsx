// Editor de bloques tipo Notion: párrafos, títulos, listas, tareas, citas, avisos, código y divisores.
// Atajos: "# ", "## ", "### ", "- ", "1. ", "[] ", "> ", "! ", "```" y "---". "/" en un bloque vacío abre el menú.
import { useLayoutEffect, useRef, useState } from 'react';

export const BLOCK_TYPES = {
  p: 'Texto',
  h1: 'Título 1',
  h2: 'Título 2',
  h3: 'Título 3',
  ul: 'Lista',
  ol: 'Lista numerada',
  todo: 'Tarea',
  quote: 'Cita',
  callout: 'Aviso',
  code: 'Código',
  divider: 'Divisor',
};
const SHORTCUTS = [
  [/^###\s/, 'h3'], [/^##\s/, 'h2'], [/^#\s/, 'h1'], [/^[-*]\s/, 'ul'], [/^1[.)]\s/, 'ol'],
  [/^\[\s?\]\s/, 'todo'], [/^>\s/, 'quote'], [/^!\s/, 'callout'], [/^```/, 'code'],
];
const CONTINUES = ['ul', 'ol', 'todo'];

export const newBlock = (type = 'p', text = '') => ({ id: Math.random().toString(36).slice(2, 10), type, text, ...(type === 'todo' ? { checked: false } : {}) });

function AutoTextarea({ value, inputRef, ...props }) {
  const local = useRef(null);
  const ref = inputRef || local;
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = '0px';
    el.style.height = `${el.scrollHeight}px`;
  }, [value, ref]);
  return <textarea ref={ref} rows={1} value={value} {...props} />;
}

export default function BlockEditor({ blocks, onChange, onFocusBlock, editors = {} }) {
  const refs = useRef({});
  const [focus, setFocus] = useState(null); // { id, pos }
  const [menu, setMenu] = useState(null);

  useLayoutEffect(() => {
    if (!focus) return;
    const el = refs.current[focus.id];
    if (el) {
      el.focus();
      const pos = focus.pos === 'end' ? el.value.length : focus.pos;
      el.setSelectionRange(pos, pos);
    }
    setFocus(null);
  }, [focus]);

  const update = (id, patch) => onChange(blocks.map((b) => (b.id === id ? { ...b, ...patch } : b)));
  const indexOf = (id) => blocks.findIndex((b) => b.id === id);

  function setType(id, type) {
    const b = blocks[indexOf(id)];
    if (type === 'divider') {
      const i = indexOf(id);
      const after = newBlock();
      onChange([...blocks.slice(0, i), { ...b, type: 'divider', text: '' }, after, ...blocks.slice(i + 1)]);
      setFocus({ id: after.id, pos: 0 });
    } else {
      update(id, { type, ...(type === 'todo' && b.checked === undefined ? { checked: false } : {}) });
      setFocus({ id, pos: 'end' });
    }
    setMenu(null);
  }

  function remove(id) {
    const i = indexOf(id);
    const rest = blocks.filter((b) => b.id !== id);
    onChange(rest.length ? rest : [newBlock()]);
    if (rest[i - 1]) setFocus({ id: rest[i - 1].id, pos: 'end' });
    setMenu(null);
  }

  function onText(b, text) {
    if (b.type !== 'code') {
      if (text === '---') return setType(b.id, 'divider');
      for (const [re, type] of SHORTCUTS) {
        if (re.test(text) && b.type === 'p') {
          update(b.id, { type, text: text.replace(re, ''), ...(type === 'todo' ? { checked: false } : {}) });
          return setFocus({ id: b.id, pos: 0 });
        }
      }
    }
    if (text === '/' && !b.text) setMenu(b.id);
    update(b.id, { text });
  }

  function onKeyDown(e, b) {
    const el = e.currentTarget;
    const i = indexOf(b.id);
    const atStart = el.selectionStart === 0 && el.selectionEnd === 0;
    if (menu && e.key === 'Escape') return setMenu(null);

    if (e.key === 'Enter' && !e.shiftKey && b.type !== 'code') {
      e.preventDefault();
      if (CONTINUES.includes(b.type) && !b.text) return update(b.id, { type: 'p' });
      const before = b.text.slice(0, el.selectionStart);
      const after = b.text.slice(el.selectionEnd);
      const next = newBlock(CONTINUES.includes(b.type) ? b.type : 'p', after);
      onChange([...blocks.slice(0, i), { ...b, text: before }, next, ...blocks.slice(i + 1)]);
      return setFocus({ id: next.id, pos: 0 });
    }
    if (e.key === 'Backspace' && atStart) {
      if (b.type !== 'p') {
        e.preventDefault();
        return update(b.id, { type: 'p' });
      }
      const prev = blocks[i - 1];
      if (!prev) return;
      e.preventDefault();
      if (prev.type === 'divider') return onChange(blocks.filter((x) => x.id !== prev.id));
      const pos = prev.text.length;
      onChange(blocks.filter((x) => x.id !== b.id).map((x) => (x.id === prev.id ? { ...x, text: x.text + b.text } : x)));
      return setFocus({ id: prev.id, pos });
    }
    if (e.key === 'ArrowUp' && atStart && blocks[i - 1]) {
      e.preventDefault();
      return setFocus({ id: blocks[i - 1].id, pos: 'end' });
    }
    if (e.key === 'ArrowDown' && el.selectionStart === el.value.length && blocks[i + 1]) {
      e.preventDefault();
      setFocus({ id: blocks[i + 1].id, pos: 0 });
    }
  }

  let olCount = 0;
  return (
    <div className="blocks">
      {blocks.map((b) => {
        olCount = b.type === 'ol' ? olCount + 1 : 0;
        const editor = editors[b.id];
        return (
          <div key={b.id} className={`block block-${b.type} ${editor ? 'block-remote' : ''}`} style={editor ? { '--c': editor.color } : undefined}>
            {editor && <span className="block-who">{editor.name.split(' ')[0]}</span>}
            <button type="button" className="block-handle" aria-label="Tipo de bloque" onClick={() => setMenu(menu === b.id ? null : b.id)}>⋮⋮</button>
            {menu === b.id && (
              <div className="menu block-menu" role="menu">
                {Object.entries(BLOCK_TYPES).map(([k, label]) => (
                  <button key={k} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => { if (b.text === '/') update(b.id, { text: '' }); setType(b.id, k); }}>{label}</button>
                ))}
                <button type="button" className="danger" onClick={() => remove(b.id)}>Eliminar bloque</button>
              </div>
            )}
            {b.type === 'divider' ? <hr /> : (
              <>
                {b.type === 'ul' && <span className="block-marker">•</span>}
                {b.type === 'ol' && <span className="block-marker">{olCount}.</span>}
                {b.type === 'todo' && (
                  <input type="checkbox" className="block-check" checked={!!b.checked} aria-label="Completada"
                    onChange={(e) => update(b.id, { checked: e.target.checked })} />
                )}
                {b.type === 'callout' && <span className="block-marker">💡</span>}
                <AutoTextarea
                  inputRef={{ get current() { return refs.current[b.id]; }, set current(el) { refs.current[b.id] = el; } }}
                  value={b.text}
                  spellCheck={b.type !== 'code'}
                  placeholder={b.type === 'p' ? 'Escribe, o «/» para elegir un bloque…' : BLOCK_TYPES[b.type]}
                  onChange={(e) => onText(b, e.target.value)}
                  onKeyDown={(e) => onKeyDown(e, b)}
                  onFocus={() => onFocusBlock?.(b.id)}
                />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
