// API REST del SGP (/api)
import express from 'express';
import { query, one, tx } from './db.js';
import {
  login, logout, requireUser, requireAdmin, createUser, httpError,
  hashPassword, validatePassword, publicUser,
} from './auth.js';
import { emitBoard, isMember } from './realtime.js';
import { vapidPublicKey, saveSubscription, removeSubscription, notify } from './push.js';
import { buildInstallments, FREQUENCIES } from '../sgp/src/shared/schedule.js';
import bcrypt from 'bcryptjs';

export const api = express.Router();

const ah = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// ---------- Validación ----------
const KINDS = ['ingreso', 'gasto', 'egreso'];
const MODES = ['ahorro', 'presupuesto', 'ambos'];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function str(v, field, { max = 200, required = true } = {}) {
  const s = String(v ?? '').trim();
  if (required && !s) throw httpError(400, `${field} es obligatorio`);
  return s.slice(0, max);
}
function amount(v, field = 'El monto') {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > 1e12) throw httpError(400, `${field} no es válido`);
  return Math.round(n * 100) / 100;
}
function date(v, field = 'La fecha') {
  if (!DATE_RE.test(String(v || ''))) throw httpError(400, `${field} no es válida`);
  return String(v);
}
function oneOf(v, list, field) {
  if (!list.includes(v)) throw httpError(400, `${field} no es válido`);
  return v;
}
const id = (v) => {
  const n = Number(v);
  if (!Number.isInteger(n) || n <= 0) throw httpError(404, 'No encontrado');
  return n;
};

// ---------- Permisos ----------
async function boardFor(req, boardId) {
  const board = await one(
    `SELECT b.*, m.role AS my_role FROM boards b
     JOIN board_members m ON m.board_id = b.id AND m.user_id = ? WHERE b.id = ?`,
    [req.user.id, id(boardId)],
  );
  if (!board) throw httpError(404, 'Tablero no encontrado');
  return board;
}

/** Busca el tablero dueño de una fila (meta, cuota, página…) y verifica que el usuario sea miembro. */
async function ownerBoard(req, sql, entityId) {
  const row = await one(sql, [id(entityId)]);
  if (!row || !(await isMember(row.board_id, req.user.id))) throw httpError(404, 'No encontrado');
  return row.board_id;
}
const BOARD_OF = {
  goal: 'SELECT board_id FROM savings_goals WHERE id = ?',
  installment: 'SELECT g.board_id FROM savings_installments i JOIN savings_goals g ON g.id = i.goal_id WHERE i.id = ?',
  category: 'SELECT board_id FROM budget_categories WHERE id = ?',
  entry: 'SELECT board_id FROM budget_entries WHERE id = ?',
  tag: 'SELECT board_id FROM tags WHERE id = ?',
  page: 'SELECT board_id FROM pages WHERE id = ?',
};

// ---------- Tags ----------
async function setTags(q, entity, entityId, tagIds, boardId) {
  if (!Array.isArray(tagIds)) return;
  await q('DELETE FROM taggings WHERE entity = ? AND entity_id = ?', [entity, entityId]);
  const ids = [...new Set(tagIds.map(Number).filter(Number.isInteger))];
  if (!ids.length) return;
  const valid = await q('SELECT id FROM tags WHERE board_id = ? AND id IN (?)', [boardId, ids]);
  if (valid.length) {
    await q('INSERT INTO taggings (tag_id, entity, entity_id) VALUES ?', [valid.map((t) => [t.id, entity, entityId])]);
  }
}
async function withTags(entity, rows) {
  if (!rows.length) return rows;
  const links = await query('SELECT tag_id, entity_id FROM taggings WHERE entity = ? AND entity_id IN (?)', [
    entity, rows.map((r) => r.id),
  ]);
  return rows.map((r) => ({ ...r, tags: links.filter((l) => l.entity_id === r.id).map((l) => l.tag_id) }));
}

// ---------- CSRF: toda petición que modifica exige un encabezado propio ----------
api.use((req, _res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  if (req.get('x-sgp') !== '1') return next(httpError(403, 'Petición no permitida'));
  next();
});

// ---------- Sesión ----------
api.post('/auth/login', ah(async (req, res) => res.json({ user: await login(req, res) })));
api.post('/auth/logout', ah(async (req, res) => { await logout(req, res); res.json({ ok: true }); }));
api.get('/auth/me', (req, res) => res.json({ user: req.user || null }));

api.use(requireUser);

api.patch('/auth/me', ah(async (req, res) => {
  const b = req.body || {};
  if (b.name !== undefined) await query('UPDATE users SET name = ? WHERE id = ?', [str(b.name, 'El nombre', { max: 120 }), req.user.id]);
  if (b.color !== undefined && /^#[0-9a-f]{6}$/i.test(b.color)) await query('UPDATE users SET color = ? WHERE id = ?', [b.color, req.user.id]);
  if (b.newPassword !== undefined) {
    const u = await one('SELECT password_hash FROM users WHERE id = ?', [req.user.id]);
    if (!(await bcrypt.compare(String(b.currentPassword || ''), u.password_hash))) throw httpError(400, 'La contraseña actual no coincide');
    const err = validatePassword(b.newPassword);
    if (err) throw httpError(400, err);
    await query('UPDATE users SET password_hash = ? WHERE id = ?', [await hashPassword(b.newPassword), req.user.id]);
  }
  res.json({ user: publicUser(await one('SELECT * FROM users WHERE id = ?', [req.user.id])) });
}));

// Usuarios activos del sistema (para anclarlos a un tablero)
api.get('/users', ah(async (_req, res) => {
  res.json({ users: await query('SELECT id, name, email, color FROM users WHERE active = 1 ORDER BY name') });
}));

// ---------- Administración de usuarios (sin registro abierto) ----------
api.get('/admin/users', requireAdmin, ah(async (_req, res) => {
  const users = await query('SELECT * FROM users ORDER BY created_at');
  res.json({ users: users.map((u) => ({ ...publicUser(u), created_at: u.created_at })) });
}));

api.post('/admin/users', requireAdmin, ah(async (req, res) => {
  res.status(201).json({ user: await createUser(req.body || {}) });
}));

api.patch('/admin/users/:id', requireAdmin, ah(async (req, res) => {
  const userId = id(req.params.id);
  const b = req.body || {};
  if (!(await one('SELECT id FROM users WHERE id = ?', [userId]))) throw httpError(404, 'Usuario no encontrado');
  if (userId === req.user.id && (b.active === false || b.role === 'user')) {
    throw httpError(400, 'No puedes quitarte el acceso ni el rol de administrador a ti mismo');
  }
  if (b.name !== undefined) await query('UPDATE users SET name = ? WHERE id = ?', [str(b.name, 'El nombre', { max: 120 }), userId]);
  if (b.role !== undefined) await query('UPDATE users SET role = ? WHERE id = ?', [oneOf(b.role, ['admin', 'user'], 'El rol'), userId]);
  if (b.active !== undefined) {
    await query('UPDATE users SET active = ? WHERE id = ?', [b.active ? 1 : 0, userId]);
    if (!b.active) await query('DELETE FROM sessions WHERE user_id = ?', [userId]);
  }
  if (b.password !== undefined) {
    const err = validatePassword(b.password);
    if (err) throw httpError(400, err);
    await query('UPDATE users SET password_hash = ? WHERE id = ?', [await hashPassword(b.password), userId]);
    await query('DELETE FROM sessions WHERE user_id = ?', [userId]);
  }
  res.json({ user: publicUser(await one('SELECT * FROM users WHERE id = ?', [userId])) });
}));

// ---------- Tableros ----------
api.get('/boards', ah(async (req, res) => {
  const boards = await query(
    `SELECT b.id, b.name, b.mode, b.currency, b.updated_at, m.role AS my_role,
       (SELECT COUNT(*) FROM board_members x WHERE x.board_id = b.id) AS members
     FROM boards b JOIN board_members m ON m.board_id = b.id AND m.user_id = ?
     ORDER BY b.updated_at DESC`,
    [req.user.id],
  );
  res.json({ boards });
}));

function goalInput(g) {
  const goal = {
    name: str(g.name, 'El nombre de la meta', { max: 160 }),
    target_amount: amount(g.target_amount, 'La meta'),
    start_date: date(g.start_date, 'La fecha de inicio'),
    end_date: date(g.end_date, 'El plazo'),
    frequency: oneOf(g.frequency, Object.keys(FREQUENCIES), 'La frecuencia'),
    reminder_time: /^\d{2}:\d{2}$/.test(g.reminder_time || '') ? `${g.reminder_time}:00` : '09:00:00',
    notes: str(g.notes, 'Notas', { max: 5000, required: false }) || null,
  };
  if (goal.target_amount <= 0) throw httpError(400, 'La meta debe ser mayor que cero');
  if (goal.end_date < goal.start_date) throw httpError(400, 'El plazo debe ser posterior a la fecha de inicio');
  return goal;
}

async function insertGoal(q, boardId, userId, goal, tags) {
  const r = await q(
    `INSERT INTO savings_goals (board_id, name, target_amount, start_date, end_date, frequency, reminder_time, notes, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [boardId, goal.name, goal.target_amount, goal.start_date, goal.end_date, goal.frequency, goal.reminder_time, goal.notes, userId],
  );
  const rows = buildInstallments(goal).map((i) => [r.insertId, i.seq, i.due_date, i.amount]);
  await q('INSERT INTO savings_installments (goal_id, seq, due_date, amount) VALUES ?', [rows]);
  await setTags(q, 'goal', r.insertId, tags, boardId);
  return r.insertId;
}

// El asistente crea el tablero, sus miembros, la meta de ahorro y las categorías de presupuesto de una vez
api.post('/boards', ah(async (req, res) => {
  const b = req.body || {};
  const name = str(b.name, 'El nombre del tablero', { max: 120 });
  const mode = oneOf(b.mode, MODES, 'El tipo de tablero');
  const currency = /^[A-Z]{3}$/.test(b.currency || '') ? b.currency : 'COP';
  const goal = mode !== 'presupuesto' && b.savings ? goalInput(b.savings) : null;
  const categories = mode !== 'ahorro' && Array.isArray(b.categories)
    ? b.categories.filter((c) => String(c?.name || '').trim()).map((c) => ({
        name: str(c.name, 'La categoría', { max: 120 }),
        kind: oneOf(c.kind, KINDS, 'El tipo de categoría'),
        planned_amount: amount(c.planned_amount || 0),
      }))
    : [];

  const { boardId, added } = await tx(async (q) => {
    const r = await q('INSERT INTO boards (name, mode, currency, owner_id) VALUES (?, ?, ?, ?)', [name, mode, currency, req.user.id]);
    const members = [...new Set((b.memberIds || []).map(Number).filter((n) => Number.isInteger(n) && n !== req.user.id))];
    const valid = members.length ? await q('SELECT id FROM users WHERE active = 1 AND id IN (?)', [members]) : [];
    await q('INSERT INTO board_members (board_id, user_id, role) VALUES ?', [[
      [r.insertId, req.user.id, 'owner'], ...valid.map((u) => [r.insertId, u.id, 'member']),
    ]]);
    if (goal) await insertGoal(q, r.insertId, req.user.id, goal, []);
    if (categories.length) {
      await q('INSERT INTO budget_categories (board_id, name, kind, planned_amount) VALUES ?', [
        categories.map((c) => [r.insertId, c.name, c.kind, c.planned_amount]),
      ]);
    }
    await q('INSERT INTO pages (board_id, title, icon, content, created_by) VALUES (?, ?, ?, ?, ?)', [
      r.insertId, 'Bienvenida', '📌',
      JSON.stringify([
        { id: 'b1', type: 'h1', text: `Tablero «${name}»` },
        { id: 'b2', type: 'p', text: 'Usa las páginas para describir proyectos, anotar acuerdos y llevar el paso a paso de tus ahorros.' },
        { id: 'b3', type: 'todo', text: 'Definir el primer objetivo', checked: false },
      ]),
      req.user.id,
    ]);
    return { boardId: r.insertId, added: valid };
  });
  for (const u of added) {
    notify(u.id, { title: 'Te anclaron a un tablero', body: `${req.user.name} te agregó a «${name}».`, url: `/app/tableros/${boardId}`, boardId })
      .catch((err) => console.warn('[sgp] aviso de anclaje', err.message));
  }
  res.status(201).json({ id: boardId });
}));

api.get('/boards/:id', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const members = await query(
    `SELECT u.id, u.name, u.email, u.color, m.role FROM board_members m JOIN users u ON u.id = m.user_id
     WHERE m.board_id = ? ORDER BY m.role DESC, u.name`,
    [board.id],
  );
  const tags = await query('SELECT id, name, color FROM tags WHERE board_id = ? ORDER BY name', [board.id]);
  res.json({ board, members, tags });
}));

api.patch('/boards/:id', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const b = req.body || {};
  if (b.name !== undefined) await query('UPDATE boards SET name = ? WHERE id = ?', [str(b.name, 'El nombre', { max: 120 }), board.id]);
  if (b.mode !== undefined) await query('UPDATE boards SET mode = ? WHERE id = ?', [oneOf(b.mode, MODES, 'El tipo'), board.id]);
  if (b.currency !== undefined && /^[A-Z]{3}$/.test(b.currency)) await query('UPDATE boards SET currency = ? WHERE id = ?', [b.currency, board.id]);
  emitBoard(board.id, 'board');
  res.json({ ok: true });
}));

api.delete('/boards/:id', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  if (board.my_role !== 'owner') throw httpError(403, 'Solo quien creó el tablero puede eliminarlo');
  await query('DELETE FROM boards WHERE id = ?', [board.id]);
  emitBoard(board.id, 'deleted');
  res.json({ ok: true });
}));

// Anclar usuarios después de creado el tablero
api.post('/boards/:id/members', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const userId = id(req.body?.userId);
  const user = await one('SELECT id, name FROM users WHERE id = ? AND active = 1', [userId]);
  if (!user) throw httpError(404, 'Usuario no encontrado');
  await query('INSERT IGNORE INTO board_members (board_id, user_id, role) VALUES (?, ?, ?)', [board.id, userId, 'member']);
  await notify(userId, { title: 'Te anclaron a un tablero', body: `${req.user.name} te agregó a «${board.name}».`, url: `/app/tableros/${board.id}`, boardId: board.id });
  emitBoard(board.id, 'board');
  res.json({ ok: true });
}));

api.delete('/boards/:id/members/:userId', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const userId = id(req.params.userId);
  if (userId !== req.user.id && board.my_role !== 'owner') throw httpError(403, 'Solo quien creó el tablero puede quitar miembros');
  if (userId === board.owner_id) throw httpError(400, 'Quien creó el tablero no puede salir de él');
  await query('DELETE FROM board_members WHERE board_id = ? AND user_id = ?', [board.id, userId]);
  emitBoard(board.id, 'board');
  res.json({ ok: true });
}));

// ---------- Tags ----------
api.post('/boards/:id/tags', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const name = str(req.body?.name, 'El nombre del tag', { max: 60 });
  const color = /^#[0-9a-f]{6}$/i.test(req.body?.color || '') ? req.body.color : '#1f5eff';
  const existing = await one('SELECT id, name, color FROM tags WHERE board_id = ? AND name = ?', [board.id, name]);
  if (existing) return res.json({ tag: existing });
  const r = await query('INSERT INTO tags (board_id, name, color) VALUES (?, ?, ?)', [board.id, name, color]);
  emitBoard(board.id, 'tags');
  res.status(201).json({ tag: { id: r.insertId, name, color } });
}));

api.delete('/tags/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.tag, req.params.id);
  await query('DELETE FROM tags WHERE id = ?', [id(req.params.id)]);
  emitBoard(boardId, 'tags');
  res.json({ ok: true });
}));

// ---------- Ahorro ----------
api.get('/boards/:id/goals', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const goals = await withTags('goal', await query('SELECT * FROM savings_goals WHERE board_id = ? ORDER BY created_at', [board.id]));
  const inst = goals.length
    ? await query(
        `SELECT i.*, u.name AS paid_by_name FROM savings_installments i LEFT JOIN users u ON u.id = i.paid_by
         WHERE i.goal_id IN (?) ORDER BY i.seq`,
        [goals.map((g) => g.id)],
      )
    : [];
  res.json({ goals: goals.map((g) => ({ ...g, installments: inst.filter((i) => i.goal_id === g.id) })) });
}));

api.post('/boards/:id/goals', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const goal = goalInput(req.body || {});
  const goalId = await tx((q) => insertGoal(q, board.id, req.user.id, goal, req.body?.tags));
  emitBoard(board.id, 'goals');
  res.status(201).json({ id: goalId });
}));

api.patch('/goals/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.goal, req.params.id);
  const goalId = id(req.params.id);
  const b = req.body || {};
  await tx(async (q) => {
    if (b.name !== undefined) await q('UPDATE savings_goals SET name = ? WHERE id = ?', [str(b.name, 'El nombre', { max: 160 }), goalId]);
    if (b.notes !== undefined) await q('UPDATE savings_goals SET notes = ? WHERE id = ?', [str(b.notes, 'Notas', { max: 5000, required: false }) || null, goalId]);
    if (/^\d{2}:\d{2}$/.test(b.reminder_time || '')) {
      await q('UPDATE savings_goals SET reminder_time = ? WHERE id = ?', [`${b.reminder_time}:00`, goalId]);
      await q('UPDATE savings_installments SET notified_at = NULL WHERE goal_id = ? AND paid_at IS NULL AND due_date >= CURDATE()', [goalId]);
    }
    await setTags(q, 'goal', goalId, b.tags, boardId);
  });
  emitBoard(boardId, 'goals');
  res.json({ ok: true });
}));

api.delete('/goals/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.goal, req.params.id);
  await query('DELETE FROM savings_goals WHERE id = ?', [id(req.params.id)]);
  await query("DELETE FROM taggings WHERE entity = 'goal' AND entity_id = ?", [id(req.params.id)]);
  emitBoard(boardId, 'goals');
  res.json({ ok: true });
}));

// Marcar o desmarcar una cuota como ahorrada
api.post('/installments/:id/pay', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.installment, req.params.id);
  const inst = await one('SELECT * FROM savings_installments WHERE id = ?', [id(req.params.id)]);
  const paid = req.body?.amount !== undefined ? amount(req.body.amount) : inst.amount;
  await query('UPDATE savings_installments SET paid_amount = ?, paid_at = UTC_TIMESTAMP(), paid_by = ? WHERE id = ?', [paid, req.user.id, inst.id]);
  emitBoard(boardId, 'goals');
  res.json({ ok: true });
}));

api.delete('/installments/:id/pay', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.installment, req.params.id);
  await query('UPDATE savings_installments SET paid_amount = NULL, paid_at = NULL, paid_by = NULL WHERE id = ?', [id(req.params.id)]);
  emitBoard(boardId, 'goals');
  res.json({ ok: true });
}));

// Cambiar fecha o monto de una cuota (reprograma el recordatorio)
api.patch('/installments/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.installment, req.params.id);
  const b = req.body || {};
  const instId = id(req.params.id);
  if (b.due_date !== undefined) await query('UPDATE savings_installments SET due_date = ?, notified_at = NULL WHERE id = ?', [date(b.due_date), instId]);
  if (b.amount !== undefined) await query('UPDATE savings_installments SET amount = ? WHERE id = ?', [amount(b.amount), instId]);
  emitBoard(boardId, 'goals');
  res.json({ ok: true });
}));

// ---------- Presupuesto ----------
api.get('/boards/:id/budget', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const month = /^\d{4}-\d{2}$/.test(req.query.month || '') ? req.query.month : new Date().toISOString().slice(0, 7);
  const categories = await query('SELECT * FROM budget_categories WHERE board_id = ? ORDER BY kind, name', [board.id]);
  const entries = await withTags('entry', await query(
    `SELECT e.*, u.name AS created_by_name FROM budget_entries e JOIN users u ON u.id = e.created_by
     WHERE e.board_id = ? AND e.entry_date >= ? AND e.entry_date < DATE_ADD(?, INTERVAL 1 MONTH)
     ORDER BY e.entry_date DESC, e.id DESC`,
    [board.id, `${month}-01`, `${month}-01`],
  ));
  res.json({ month, categories, entries });
}));

api.post('/boards/:id/categories', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const b = req.body || {};
  const r = await query('INSERT INTO budget_categories (board_id, name, kind, planned_amount) VALUES (?, ?, ?, ?)', [
    board.id, str(b.name, 'La categoría', { max: 120 }), oneOf(b.kind, KINDS, 'El tipo'), amount(b.planned_amount || 0),
  ]);
  emitBoard(board.id, 'budget');
  res.status(201).json({ id: r.insertId });
}));

api.patch('/categories/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.category, req.params.id);
  const b = req.body || {};
  const catId = id(req.params.id);
  if (b.name !== undefined) await query('UPDATE budget_categories SET name = ? WHERE id = ?', [str(b.name, 'La categoría', { max: 120 }), catId]);
  if (b.planned_amount !== undefined) await query('UPDATE budget_categories SET planned_amount = ? WHERE id = ?', [amount(b.planned_amount), catId]);
  emitBoard(boardId, 'budget');
  res.json({ ok: true });
}));

api.delete('/categories/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.category, req.params.id);
  await query('DELETE FROM budget_categories WHERE id = ?', [id(req.params.id)]);
  emitBoard(boardId, 'budget');
  res.json({ ok: true });
}));

async function entryInput(b, boardId) {
  const kind = oneOf(b.kind, KINDS, 'El tipo');
  let categoryId = b.category_id ? Number(b.category_id) : null;
  if (categoryId && !(await one('SELECT id FROM budget_categories WHERE id = ? AND board_id = ?', [categoryId, boardId]))) categoryId = null;
  return {
    kind,
    category_id: categoryId,
    description: str(b.description, 'La descripción', { max: 255 }),
    amount: amount(b.amount),
    entry_date: date(b.entry_date),
  };
}

api.post('/boards/:id/entries', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const e = await entryInput(req.body || {}, board.id);
  const entryId = await tx(async (q) => {
    const r = await q(
      'INSERT INTO budget_entries (board_id, category_id, kind, description, amount, entry_date, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [board.id, e.category_id, e.kind, e.description, e.amount, e.entry_date, req.user.id],
    );
    await setTags(q, 'entry', r.insertId, req.body?.tags, board.id);
    return r.insertId;
  });
  emitBoard(board.id, 'budget');
  res.status(201).json({ id: entryId });
}));

api.patch('/entries/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.entry, req.params.id);
  const entryId = id(req.params.id);
  const current = await one('SELECT * FROM budget_entries WHERE id = ?', [entryId]);
  const e = await entryInput({ ...current, ...req.body }, boardId);
  await tx(async (q) => {
    await q('UPDATE budget_entries SET category_id = ?, kind = ?, description = ?, amount = ?, entry_date = ? WHERE id = ?', [
      e.category_id, e.kind, e.description, e.amount, e.entry_date, entryId,
    ]);
    await setTags(q, 'entry', entryId, req.body?.tags, boardId);
  });
  emitBoard(boardId, 'budget');
  res.json({ ok: true });
}));

api.delete('/entries/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.entry, req.params.id);
  await query('DELETE FROM budget_entries WHERE id = ?', [id(req.params.id)]);
  await query("DELETE FROM taggings WHERE entity = 'entry' AND entity_id = ?", [id(req.params.id)]);
  emitBoard(boardId, 'budget');
  res.json({ ok: true });
}));

// ---------- Resumen ----------
api.get('/boards/:id/summary', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const month = new Date().toISOString().slice(0, 7);
  const savings = await one(
    `SELECT COALESCE(SUM(g.target_amount), 0) AS target,
       (SELECT COALESCE(SUM(i.paid_amount), 0) FROM savings_installments i JOIN savings_goals g2 ON g2.id = i.goal_id WHERE g2.board_id = ?) AS saved,
       COUNT(*) AS goals
     FROM savings_goals g WHERE g.board_id = ?`,
    [board.id, board.id],
  );
  const next = await query(
    `SELECT i.id, i.due_date, i.amount, i.seq, g.name AS goal FROM savings_installments i
     JOIN savings_goals g ON g.id = i.goal_id
     WHERE g.board_id = ? AND i.paid_at IS NULL ORDER BY i.due_date LIMIT 5`,
    [board.id],
  );
  const totals = await query(
    `SELECT kind, SUM(amount) AS total FROM budget_entries
     WHERE board_id = ? AND entry_date >= ? AND entry_date < DATE_ADD(?, INTERVAL 1 MONTH) GROUP BY kind`,
    [board.id, `${month}-01`, `${month}-01`],
  );
  const planned = await query('SELECT kind, SUM(planned_amount) AS total FROM budget_categories WHERE board_id = ? GROUP BY kind', [board.id]);
  const pages = await query('SELECT id, title, icon, updated_at FROM pages WHERE board_id = ? ORDER BY updated_at DESC LIMIT 5', [board.id]);
  const byKind = (rows) => Object.fromEntries(KINDS.map((k) => [k, Number(rows.find((r) => r.kind === k)?.total || 0)]));
  res.json({ month, savings, next, actual: byKind(totals), planned: byKind(planned), pages });
}));

// ---------- Páginas tipo Notion ----------
api.get('/boards/:id/pages', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  const pages = await withTags('page', await query(
    'SELECT id, parent_id, title, icon, updated_at FROM pages WHERE board_id = ? ORDER BY created_at',
    [board.id],
  ));
  res.json({ pages });
}));

api.post('/boards/:id/pages', ah(async (req, res) => {
  const board = await boardFor(req, req.params.id);
  let parentId = req.body?.parent_id ? Number(req.body.parent_id) : null;
  if (parentId && !(await one('SELECT id FROM pages WHERE id = ? AND board_id = ?', [parentId, board.id]))) parentId = null;
  const r = await query('INSERT INTO pages (board_id, parent_id, title, icon, content, created_by, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?)', [
    board.id, parentId, str(req.body?.title || 'Sin título', 'El título'), req.body?.icon || null,
    JSON.stringify([{ id: 'b1', type: 'p', text: '' }]), req.user.id, req.user.id,
  ]);
  emitBoard(board.id, 'pages');
  res.status(201).json({ id: r.insertId });
}));

api.get('/pages/:id', ah(async (req, res) => {
  await ownerBoard(req, BOARD_OF.page, req.params.id);
  const [page] = await withTags('page', await query(
    `SELECT p.*, u.name AS updated_by_name FROM pages p LEFT JOIN users u ON u.id = p.updated_by WHERE p.id = ?`,
    [id(req.params.id)],
  ));
  let content = [];
  try { content = JSON.parse(page.content || '[]'); } catch { /* contenido dañado: página vacía */ }
  res.json({ page: { ...page, content } });
}));

api.patch('/pages/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.page, req.params.id);
  const pageId = id(req.params.id);
  const b = req.body || {};
  await tx(async (q) => {
    if (b.title !== undefined) await q('UPDATE pages SET title = ? WHERE id = ?', [str(b.title, 'El título', { required: false }) || 'Sin título', pageId]);
    if (b.icon !== undefined) await q('UPDATE pages SET icon = ? WHERE id = ?', [String(b.icon || '').slice(0, 16) || null, pageId]);
    if (b.content !== undefined) {
      if (!Array.isArray(b.content)) throw httpError(400, 'Contenido inválido');
      const json = JSON.stringify(b.content);
      if (json.length > 2_000_000) throw httpError(413, 'La página es demasiado grande');
      await q('UPDATE pages SET content = ? WHERE id = ?', [json, pageId]);
    }
    if (b.parent_id !== undefined) {
      const parentId = b.parent_id ? Number(b.parent_id) : null;
      if (parentId === pageId) throw httpError(400, 'Una página no puede estar dentro de sí misma');
      await q('UPDATE pages SET parent_id = ? WHERE id = ?', [parentId, pageId]);
    }
    await q('UPDATE pages SET updated_by = ? WHERE id = ?', [req.user.id, pageId]);
    await setTags(q, 'page', pageId, b.tags, boardId);
  });
  // El contenido ya viaja por socket mientras se escribe; aquí solo se avisa que la lista cambió
  emitBoard(boardId, 'pages', { pageId, by: req.user.id, structural: b.title !== undefined || b.icon !== undefined || b.tags !== undefined || b.parent_id !== undefined });
  res.json({ ok: true });
}));

api.delete('/pages/:id', ah(async (req, res) => {
  const boardId = await ownerBoard(req, BOARD_OF.page, req.params.id);
  await query('DELETE FROM pages WHERE id = ?', [id(req.params.id)]);
  emitBoard(boardId, 'pages', { structural: true });
  res.json({ ok: true });
}));

// ---------- Notificaciones y Web Push ----------
api.get('/notifications', ah(async (req, res) => {
  const items = await query('SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 30', [req.user.id]);
  res.json({ notifications: items, unread: items.filter((n) => !n.read_at).length });
}));

api.post('/notifications/read', ah(async (req, res) => {
  await query('UPDATE notifications SET read_at = UTC_TIMESTAMP() WHERE user_id = ? AND read_at IS NULL', [req.user.id]);
  res.json({ ok: true });
}));

api.get('/push/key', (_req, res) => res.json({ key: vapidPublicKey() }));

api.post('/push/subscribe', ah(async (req, res) => {
  await saveSubscription(req.user.id, req.body?.subscription);
  res.json({ ok: true });
}));

api.post('/push/unsubscribe', ah(async (req, res) => {
  await removeSubscription(req.user.id, req.body?.endpoint);
  res.json({ ok: true });
}));

api.post('/push/test', ah(async (req, res) => {
  await notify(req.user.id, { title: 'SGP', body: 'Las notificaciones están activas en este dispositivo.', url: '/app' });
  res.json({ ok: true });
}));

api.use((_req, _res, next) => next(httpError(404, 'Ruta no encontrada')));
