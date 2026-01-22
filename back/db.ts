import { Pool } from 'pg';

// Создаем пул подключений (это эффективнее, чем открывать/закрывать каждый раз)
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Проверка связи (опционально, чтобы видеть в консоли)
pool.connect()
  .then(() => console.log('✅ PostgreSQL подключен через pg'))
  .catch((err) => console.error('❌ Ошибка подключения к БД', err));