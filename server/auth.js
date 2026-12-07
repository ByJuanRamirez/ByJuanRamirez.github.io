// Sesiones con cookie httpOnly. No hay registro abierto: los usuarios los crea un administrador.
import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query, one } from './db.js';
import { config } from './config.js';

export const COOKIE = 'sgp_session';
const PALETTE = ['#1f5eff', '#00b3d6', '#0d8a5f', '#b26a00', '#d6336c', '#7c3aed', '#e8590c', '#2b8a3e'];

const DUMMY_HASH = bcrypt.hashSync('sgp-dummy-password', 12);
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

export function parseCookies(header = '') {
  const out = {};
  for (const part of header.split(';')) {
    const i = part.indexOf('=');
    if (i < 0) continue;
    const k = part.slice(0, i).trim();
    if (k) out[k] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

export const publicUser = (u) =>
  u && { id: u.id, email: u.email, name: u.name, role: u.role, color: u.color, active: !!u.active };

export async function hashPassword(pw) {
  return bcrypt.hash(pw, 12);
}

export function validatePassword(pw) {
  if (typeof pw !== 'string' || pw.length < 8) return 'La contraseña debe tener al menos 8 caracteres';
  return null;
}

export async function createUser({ email, name, password, role = 'user' }) {
  email = String(email || '').trim().toLowerCase();
  name = String(name || '').trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, 'Correo inválido');
  if (!name) throw httpError(400, 'El nombre es obligatorio');
  const pwErr = validatePassword(password);
  if (pwErr) throw httpError(400, pwErr);
  if (await one('SELECT id FROM users WHERE email = ?', [email])) throw httpError(409, 'Ya existe un usuario con ese correo');
  const { c } = await one('SELECT COUNT(*) AS c FROM users');
  const color = PALETTE[c % PALETTE.length];
  const res = await query(
    'INSERT INTO users (email, name, password_hash, role, color) VALUES (?, ?, ?, ?, ?)',
    [email, name, await hashPassword(password), role === 'admin' ? 'admin' : 'user', color],
  );
  return publicUser(await one('SELECT * FROM users WHERE id = ?', [res.insertId]));
}

export async function ensureAdmin() {
  const { c } = await one('SELECT COUNT(*) AS c FROM users');
  if (c > 0) return;
  if (!config.adminEmail || !config.adminPassword) {
    console.warn('[sgp] No hay usuarios. Define SGP_ADMIN_EMAIL y SGP_ADMIN_PASSWORD, o ejecuta: npm run sgp:user');
    return;
  }
  await createUser({ email: config.adminEmail, name: config.adminName, password: config.adminPassword, role: 'admin' });
  console.log(`[sgp] Administrador inicial creado: ${config.adminEmail}`);
}

// Intentos de inicio de sesión: 10 por IP+correo cada 15 minutos
const attempts = new Map();
function tooManyAttempts(key) {
  const now = Date.now();
  const list = (attempts.get(key) || []).filter((t) => now - t < 15 * 60_000);
  attempts.set(key, list);
  return list.length >= 10;
}

export async function login(req, res) {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const password = String(req.body?.password || '');
  const key = `${req.ip}|${email}`;
  if (tooManyAttempts(key)) throw httpError(429, 'Demasiados intentos. Espera unos minutos.');
  const user = await one('SELECT * FROM users WHERE email = ?', [email]);
  // Compara siempre para no revelar si el correo existe por el tiempo de respuesta
  const ok = await bcrypt.compare(password, user?.password_hash || DUMMY_HASH);
  if (!user || !ok || !user.active) {
    attempts.get(key).push(Date.now());
    throw httpError(401, user && ok && !user.active ? 'Tu usuario está desactivado' : 'Correo o contraseña incorrectos');
  }
  attempts.delete(key);
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + config.sessionDays * 86400_000);
  await query('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)', [
    sha256(token), user.id, expires.toISOString().slice(0, 19).replace('T', ' '),
  ]);
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: req.secure,
    path: '/',
    expires,
  });
  return publicUser(user);
}

export async function logout(req, res) {
  const token = parseCookies(req.headers.cookie)[COOKIE];
  if (token) await query('DELETE FROM sessions WHERE token_hash = ?', [sha256(token)]);
  res.clearCookie(COOKIE, { path: '/' });
}

/** Usuario de la sesión a partir del encabezado Cookie, o null. */
export async function userFromCookie(cookieHeader) {
  const token = parseCookies(cookieHeader)[COOKIE];
  if (!token) return null;
  const user = await one(
    `SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > UTC_TIMESTAMP() AND u.active = 1`,
    [sha256(token)],
  );
  return publicUser(user);
}

export async function attachUser(req, _res, next) {
  try {
    req.user = await userFromCookie(req.headers.cookie);
    next();
  } catch (err) {
    next(err);
  }
}

export function requireUser(req, _res, next) {
  if (!req.user) return next(httpError(401, 'Inicia sesión'));
  next();
}

export function requireAdmin(req, _res, next) {
  if (req.user?.role !== 'admin') return next(httpError(403, 'Solo para administradores'));
  next();
}

export async function cleanupSessions() {
  await query('DELETE FROM sessions WHERE expires_at < UTC_TIMESTAMP()');
}

export function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}
