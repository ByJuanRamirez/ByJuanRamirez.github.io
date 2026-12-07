import { initials } from '../lib/format.js';

export default function Avatar({ user, size = 28, ring = false }) {
  return (
    <span className={`avatar ${ring ? 'avatar-ring' : ''}`} title={user?.name}
      style={{ '--c': user?.color || '#1f5eff', width: size, height: size, fontSize: size * 0.38 }}>
      {initials(user?.name)}
    </span>
  );
}
