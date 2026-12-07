// Crea un usuario desde la terminal (no hay registro abierto).
// Uso: npm run sgp:user -- --email ana@correo.com --name "Ana" [--admin]
//      La contraseña se pide por consola, o se pasa con SGP_NEW_PASSWORD.
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
import { migrate, pool } from '../db.js';
import { createUser } from '../auth.js';

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const rl = readline.createInterface({ input: stdin, output: stdout });
try {
  const email = flag('email') || (await rl.question('Correo: '));
  const name = flag('name') || (await rl.question('Nombre: '));
  const password = process.env.SGP_NEW_PASSWORD || (await rl.question('Contraseña (mín. 8): '));
  await migrate();
  const user = await createUser({ email, name, password, role: args.includes('--admin') ? 'admin' : 'user' });
  console.log(`Usuario creado: ${user.email} (${user.role})`);
} catch (err) {
  console.error(`No se pudo crear: ${err.message}`);
  process.exitCode = 1;
} finally {
  rl.close();
  await pool.end();
}
