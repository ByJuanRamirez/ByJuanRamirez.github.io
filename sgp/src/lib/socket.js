// Conexión única de Socket.IO, solo en el navegador
import { io } from 'socket.io-client';

let socket = null;
export function getSocket() {
  if (typeof window === 'undefined') return null;
  if (!socket) socket = io({ path: '/socket.io', withCredentials: true });
  return socket;
}
