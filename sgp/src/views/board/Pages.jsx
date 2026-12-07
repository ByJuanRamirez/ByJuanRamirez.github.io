import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { api, useApi } from '../../lib/api.js';
import { getSocket } from '../../lib/socket.js';
import { timeAgo } from '../../lib/format.js';
import { useBoard, useBoardChange } from '../Board.jsx';
import BlockEditor, { newBlock } from '../../components/BlockEditor.jsx';
import TagPicker, { TagList } from '../../components/TagPicker.jsx';

const ICONS = ['📄', '📌', '🎯', '💰', '🏠', '✈️', '🛒', '📈', '🧾', '🗓️', '💡', '✅'];

function PageTree({ pages, parent = null, base, current, depth = 0 }) {
  const children = pages.filter((p) => p.parent_id === parent);
  if (!children.length) return null;
  return (
    <ul className="tree" style={{ '--depth': depth }}>
      {children.map((p) => (
        <li key={p.id}>
          <Link to={`${base}/${p.id}`} className={Number(current) === p.id ? 'on' : ''}>
            <span>{p.icon || '📄'}</span> {p.title}
          </Link>
          <PageTree pages={pages} parent={p.id} base={base} current={current} depth={depth + 1} />
        </li>
      ))}
    </ul>
  );
}

function PageEditor({ pageId, pages, onStructure }) {
  const { board, me } = useBoard();
  const navigate = useNavigate();
  const { data, error } = useApi(`/pages/${pageId}`);
  const [page, setPage] = useState(null);
  const [editors, setEditors] = useState({});
  const [saved, setSaved] = useState('');
  const focusedBlock = useRef(null);
  const pending = useRef({});
  const saveTimer = useRef(null);
  const emitTimer = useRef(null);
  const latest = useRef(null);
  latest.current = page;

  useEffect(() => { if (data) setPage({ ...data.page, content: data.page.content?.length ? data.page.content : [newBlock()] }); }, [data]);

  const flush = useCallback(async () => {
    clearTimeout(saveTimer.current);
    const body = pending.current;
    pending.current = {};
    if (!Object.keys(body).length) return;
    setSaved('Guardando…');
    try {
      await api(`/pages/${pageId}`, { method: 'PATCH', body });
      setSaved('Guardado');
      if (body.title !== undefined || body.icon !== undefined || body.tags !== undefined) onStructure();
    } catch (err) {
      setSaved(`No se pudo guardar: ${err.message}`);
    }
  }, [pageId, onStructure]);

  // Guarda al salir de la página
  useEffect(() => () => { flush(); }, [flush]);

  // Cambios locales: se emiten en vivo (~8/s) y se guardan tras una pausa
  function change(patch) {
    const next = { ...latest.current, ...patch };
    setPage(next);
    Object.assign(pending.current, patch);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(flush, 700);
    if (!emitTimer.current) {
      emitTimer.current = setTimeout(() => {
        emitTimer.current = null;
        const p = latest.current;
        getSocket().emit('page:edit', { pageId: Number(pageId), title: p.title, icon: p.icon, content: p.content, blockId: focusedBlock.current });
      }, 120);
    }
  }

  // Ediciones de las demás personas
  useEffect(() => {
    const socket = getSocket();
    const onEdit = (evt) => {
      if (evt.pageId !== Number(pageId) || evt.user.id === me.id) return;
      setPage((p) => {
        if (!p) return p;
        let content = evt.content || p.content;
        // No pisar el bloque que estoy escribiendo
        const mine = p.content.find((b) => b.id === focusedBlock.current);
        if (mine && evt.blockId !== mine.id) content = content.map((b) => (b.id === mine.id ? mine : b));
        return { ...p, title: evt.title ?? p.title, icon: evt.icon ?? p.icon, content };
      });
      setEditors((all) => ({ ...all, [evt.user.id]: { ...evt.user, blockId: evt.blockId, at: Date.now() } }));
    };
    socket.on('page:edit', onEdit);
    const sweep = setInterval(() => setEditors((all) => Object.fromEntries(
      Object.entries(all).filter(([, e]) => Date.now() - e.at < 4000))), 1500);
    return () => { socket.off('page:edit', onEdit); clearInterval(sweep); };
  }, [pageId, me.id]);

  if (error) return <p className="error">{error.message}</p>;
  if (!page) return <p className="muted">Abriendo página…</p>;

  const byBlock = Object.fromEntries(Object.values(editors).filter((e) => e.blockId).map((e) => [e.blockId, e]));
  const children = pages.filter((p) => p.parent_id === page.id);

  async function addChild() {
    const { id } = await api(`/boards/${board.id}/pages`, { method: 'POST', body: { title: 'Sin título', parent_id: page.id } });
    onStructure();
    navigate(`/app/tableros/${board.id}/paginas/${id}`);
  }
  async function remove() {
    if (!confirm(`¿Eliminar «${page.title}» y sus subpáginas?`)) return;
    pending.current = {};
    await api(`/pages/${page.id}`, { method: 'DELETE' });
    onStructure();
    navigate(`/app/tableros/${board.id}/paginas`);
  }

  return (
    <article className="doc">
      <div className="doc-meta">
        <span className="muted tiny">{saved || (page.updated_by_name ? `Editado por ${page.updated_by_name} ${timeAgo(page.updated_at)}` : '')}</span>
        <span>
          <button className="btn btn-ghost btn-sm" onClick={addChild}>+ Subpágina</button>
          <button className="btn btn-ghost btn-sm danger" onClick={remove}>Eliminar</button>
        </span>
      </div>
      <div className="doc-title">
        <select className="doc-icon" value={page.icon || '📄'} onChange={(e) => change({ icon: e.target.value })} aria-label="Ícono">
          {ICONS.map((i) => <option key={i}>{i}</option>)}
        </select>
        <input value={page.title} placeholder="Sin título" maxLength={200} aria-label="Título"
          onChange={(e) => change({ title: e.target.value })} onFocus={() => { focusedBlock.current = null; }} />
      </div>
      <TagPicker value={page.tags} onChange={(tags) => change({ tags })} />
      <BlockEditor blocks={page.content} editors={byBlock}
        onChange={(content) => change({ content })}
        onFocusBlock={(id) => { focusedBlock.current = id; }} />
      {children.length > 0 && (
        <div className="doc-children">
          {children.map((c) => <Link key={c.id} to={`/app/tableros/${board.id}/paginas/${c.id}`}>{c.icon || '📄'} {c.title}</Link>)}
        </div>
      )}
    </article>
  );
}

export default function Pages() {
  const { board } = useBoard();
  const { pageId } = useParams();
  const navigate = useNavigate();
  const { data, reload } = useApi(`/boards/${board.id}/pages`);
  const [filter, setFilter] = useState([]);
  useBoardChange(['pages', 'tags'], (evt) => { if (evt.scope !== 'pages' || evt.structural) reload(); });

  const base = `/app/tableros/${board.id}/paginas`;
  const pages = data?.pages || [];
  const filtered = filter.length ? pages.filter((p) => filter.every((t) => p.tags.includes(t))) : null;

  async function create() {
    const { id } = await api(`/boards/${board.id}/pages`, { method: 'POST', body: { title: 'Sin título' } });
    await reload();
    navigate(`${base}/${id}`);
  }

  return (
    <div className="pages-layout">
      <aside className="pages-side">
        <button className="btn btn-primary btn-sm btn-block" onClick={create}>+ Nueva página</button>
        <details className="side-filter">
          <summary className="tiny muted">Filtrar por tags</summary>
          <TagPicker value={filter} onChange={setFilter} />
        </details>
        {filtered ? (
          <ul className="tree">
            {filtered.map((p) => <li key={p.id}><Link to={`${base}/${p.id}`}>{p.icon || '📄'} {p.title}</Link></li>)}
          </ul>
        ) : <PageTree pages={pages} base={base} current={pageId} />}
      </aside>
      <div className="pages-main">
        {pageId
          ? <PageEditor key={pageId} pageId={pageId} pages={pages} onStructure={reload} />
          : (
            <div className="empty">
              <h2 className="h3">Páginas del tablero</h2>
              <p className="muted">Describe proyectos, guarda acuerdos y documenta el paso a paso de cada ahorro. Escribe «/» para elegir un tipo de bloque, o usa atajos como «# » para títulos y «[] » para tareas.</p>
              <ul className="list">
                {pages.map((p) => (
                  <li key={p.id}><Link to={`${base}/${p.id}`}>{p.icon || '📄'} {p.title}</Link><TagList ids={p.tags} /></li>
                ))}
              </ul>
            </div>
          )}
      </div>
    </div>
  );
}
