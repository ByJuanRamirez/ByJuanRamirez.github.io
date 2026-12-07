// Web Push (PWA) y recordatorios de cuotas de ahorro
import crypto from 'node:crypto';
import * as webpush from 'web-push';
import { config } from './config.js';
import { query, one } from './db.js';
import { emitUser } from './realtime.js';

let publicKey = '';

async function setting(k) {
  return (await one('SELECT v FROM settings WHERE k = ?', [k]))?.v ?? null;
}

export async function initPush() {
  let pub = config.vapidPublic;
  let priv = config.vapidPrivate;
  if (!pub || !priv) {
    pub = await setting('vapid_public');
    priv = await setting('vapid_private');
    if (!pub || !priv) {
      ({ publicKey: pub, privateKey: priv } = webpush.generateVAPIDKeys());
      await query('INSERT INTO settings (k, v) VALUES (?, ?), (?, ?)', ['vapid_public', pub, 'vapid_private', priv]);
      console.log('[push] Llaves VAPID generadas y guardadas en la base de datos');
    }
  }
  webpush.setVapidDetails(config.vapidSubject, pub, priv);
  publicKey = pub;
}

export const vapidPublicKey = () => publicKey;

export async function saveSubscription(userId, sub) {
  const endpoint = String(sub?.endpoint || '');
  const { p256dh, auth } = sub?.keys || {};
  if (!endpoint.startsWith('https://') || !p256dh || !auth) throw Object.assign(new Error('Suscripción inválida'), { status: 400 });
  const hash = crypto.createHash('sha256').update(endpoint).digest('hex');
  await query(
    `INSERT INTO push_subscriptions (user_id, endpoint_hash, endpoint, p256dh, auth) VALUES (?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), p256dh = VALUES(p256dh), auth = VALUES(auth)`,
    [userId, hash, endpoint, p256dh, auth],
  );
}

export async function removeSubscription(userId, endpoint) {
  const hash = crypto.createHash('sha256').update(String(endpoint || '')).digest('hex');
  await query('DELETE FROM push_subscriptions WHERE user_id = ? AND endpoint_hash = ?', [userId, hash]);
}

/** Guarda la notificación en la app, la emite por socket y la envía como push a todos sus dispositivos. */
export async function notify(userId, { title, body, url = '/app', boardId = null }) {
  const res = await query('INSERT INTO notifications (user_id, board_id, title, body, url) VALUES (?, ?, ?, ?, ?)', [
    userId, boardId, title, body, url,
  ]);
  emitUser(userId, 'notification', { id: res.insertId, title, body, url });
  const subs = await query('SELECT * FROM push_subscriptions WHERE user_id = ?', [userId]);
  const payload = JSON.stringify({ title, body, url, tag: `sgp-${res.insertId}` });
  await Promise.all(subs.map(async (s) => {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, payload, { TTL: 86400 });
    } catch (err) {
      if (err.statusCode === 404 || err.statusCode === 410) await query('DELETE FROM push_subscriptions WHERE id = ?', [s.id]);
      else console.warn('[push] fallo al enviar', err.statusCode || err.message);
    }
  }));
}

/** Fecha y hora actuales en la zona horaria del sistema (SGP_TZ). */
function nowInZone() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: config.timezone, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23',
    }).formatToParts(new Date()).map((p) => [p.type, p.value]),
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}:${parts.second}` };
}

const money = (n, cur) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(n);

/** Busca cuotas que vencen hoy (a partir de la hora del recordatorio) o antes y avisa a los miembros. */
export async function runReminders() {
  const { date, time } = nowInZone();
  const due = await query(
    `SELECT i.id, i.seq, i.due_date, i.amount, g.name AS goal, g.id AS goal_id, b.id AS board_id, b.name AS board, b.currency,
            (SELECT COUNT(*) FROM savings_installments x WHERE x.goal_id = g.id) AS total
     FROM savings_installments i
     JOIN savings_goals g ON g.id = i.goal_id
     JOIN boards b ON b.id = g.board_id
     WHERE i.paid_at IS NULL AND i.notified_at IS NULL
       AND (i.due_date < ? OR (i.due_date = ? AND g.reminder_time <= ?))
     LIMIT 200`,
    [date, date, time],
  );
  for (const i of due) {
    await query('UPDATE savings_installments SET notified_at = UTC_TIMESTAMP() WHERE id = ?', [i.id]);
    const members = await query('SELECT user_id FROM board_members WHERE board_id = ?', [i.board_id]);
    const late = i.due_date < date;
    const title = late ? `Cuota pendiente · ${i.goal}` : `Hoy toca ahorrar · ${i.goal}`;
    const body = `Cuota ${i.seq} de ${i.total}: ${money(i.amount, i.currency)} en «${i.board}»${late ? ` (vencía el ${i.due_date})` : ''}.`;
    for (const m of members) {
      await notify(m.user_id, { title, body, url: `/app/tableros/${i.board_id}/ahorro`, boardId: i.board_id });
    }
  }
  if (due.length) console.log(`[push] ${due.length} recordatorio(s) enviados`);
}

export function startReminderLoop() {
  const tick = () => runReminders().catch((err) => console.error('[push] recordatorios', err));
  setTimeout(tick, 10_000);
  return setInterval(tick, 5 * 60_000);
}
