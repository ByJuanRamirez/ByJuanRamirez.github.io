// Tiempo real con Socket.IO: presencia por tablero, punteros tipo Figma y avisos de cambios.
import { Server } from 'socket.io';
import { userFromCookie } from './auth.js';
import { one } from './db.js';

let io = null;
// boardId -> Map(socketId -> { user, path })
const presence = new Map();

const room = (boardId) => `board:${boardId}`;

export async function isMember(boardId, userId) {
  return !!(await one('SELECT 1 AS ok FROM board_members WHERE board_id = ? AND user_id = ?', [boardId, userId]));
}

function presenceList(boardId) {
  const byUser = new Map();
  for (const { user, path } of presence.get(boardId)?.values() ?? []) byUser.set(user.id, { ...user, path });
  return [...byUser.values()];
}

function broadcastPresence(boardId) {
  io.to(room(boardId)).emit('presence', { boardId, users: presenceList(boardId) });
}

function leave(socket) {
  const boardId = socket.data.boardId;
  if (!boardId) return;
  presence.get(boardId)?.delete(socket.id);
  if (presence.get(boardId)?.size === 0) presence.delete(boardId);
  socket.to(room(boardId)).emit('cursor:leave', { socketId: socket.id });
  socket.leave(room(boardId));
  socket.data.boardId = null;
  broadcastPresence(boardId);
}

export function initRealtime(httpServer) {
  io = new Server(httpServer, { path: '/socket.io', serveClient: false });

  io.use(async (socket, next) => {
    try {
      const user = await userFromCookie(socket.handshake.headers.cookie);
      if (!user) return next(new Error('unauthorized'));
      socket.data.user = { id: user.id, name: user.name, color: user.color };
      next();
    } catch (err) {
      next(err);
    }
  });

  io.on('connection', (socket) => {
    const user = socket.data.user;
    socket.join(`user:${user.id}`);

    socket.on('board:join', async ({ boardId, path } = {}, ack) => {
      boardId = Number(boardId);
      if (!boardId || !(await isMember(boardId, user.id))) return ack?.({ ok: false });
      if (socket.data.boardId !== boardId) {
        leave(socket);
        socket.join(room(boardId));
        socket.data.boardId = boardId;
        if (!presence.has(boardId)) presence.set(boardId, new Map());
      }
      presence.get(boardId).set(socket.id, { user, path: String(path || '') });
      broadcastPresence(boardId);
      ack?.({ ok: true });
    });

    socket.on('board:path', ({ path } = {}) => {
      const entry = presence.get(socket.data.boardId)?.get(socket.id);
      if (!entry) return;
      entry.path = String(path || '');
      broadcastPresence(socket.data.boardId);
    });

    socket.on('board:leave', () => leave(socket));

    // Puntero: x en fracción del ancho del lienzo, y en píxeles desde su borde superior
    socket.on('cursor', ({ x, y, path } = {}) => {
      if (!socket.data.boardId || !Number.isFinite(x) || !Number.isFinite(y)) return;
      socket.volatile.to(room(socket.data.boardId)).emit('cursor', {
        socketId: socket.id, user, x, y, path: String(path || ''),
      });
    });

    // Edición en vivo de una página: se reenvía a los demás; se guarda por la API
    socket.on('page:edit', ({ pageId, title, icon, content, blockId } = {}) => {
      if (!socket.data.boardId) return;
      socket.to(room(socket.data.boardId)).emit('page:edit', { pageId, title, icon, content, blockId: blockId ?? null, user });
    });

    socket.on('disconnect', () => leave(socket));
  });

  return io;
}

/** Avisa a los miembros conectados de un tablero que algo cambió. */
export function emitBoard(boardId, scope, extra = {}) {
  io?.to(room(boardId)).emit('changed', { boardId: Number(boardId), scope, ...extra });
}

export function emitUser(userId, event, payload) {
  io?.to(`user:${userId}`).emit(event, payload);
}
