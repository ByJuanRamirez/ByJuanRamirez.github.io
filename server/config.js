// Configuración por variables de entorno
const env = process.env;

export const config = {
  port: Number(env.PORT) || 8080,
  isProd: env.NODE_ENV === 'production',
  // Railway: DATABASE_URL=${{MySQL.MYSQL_URL}} · docker compose: lo define el compose
  databaseUrl: env.DATABASE_URL || env.MYSQL_URL || 'mysql://sgp:sgp@localhost:3306/sgp',
  timezone: env.SGP_TZ || 'America/Bogota',
  sessionDays: Number(env.SGP_SESSION_DAYS) || 30,
  // Primer administrador: solo se crea si la tabla de usuarios está vacía
  adminEmail: env.SGP_ADMIN_EMAIL || '',
  adminPassword: env.SGP_ADMIN_PASSWORD || '',
  adminName: env.SGP_ADMIN_NAME || 'Administrador',
  // Contacto para Web Push (VAPID). Las llaves se generan y guardan en la DB si no se definen.
  vapidSubject: env.SGP_VAPID_SUBJECT || 'https://byjuanramirez.com',
  vapidPublic: env.SGP_VAPID_PUBLIC_KEY || '',
  vapidPrivate: env.SGP_VAPID_PRIVATE_KEY || '',
  canonicalHost: env.SGP_CANONICAL_HOST || 'byjuanramirez.com',
};
