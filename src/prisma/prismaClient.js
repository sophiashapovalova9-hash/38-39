// Импортируем PrismaClient из сгенерированной папки. 
// Это клиент с готовыми методами для работы с таблицами
import { PrismaClient } from "./generated/prisma/index.js";

// Импортируем PrismaPg — специальный адаптер, позволяющий Prisma работать 
// через нативный драйвер PostgreSQL
import { PrismaPg } from "@prisma/adapter-pg";

// Импортируем сам драйвер pg
import pg from "pg";

// Создаём адаптер. Передаём в PrismaPg новый pg.Pool.
const adapter = new PrismaPg(
  new pg.Pool({
    // Строка подключения берётся из переменных окружения
    connectionString: process.env.DATABASE_URL,
  }),
);

// Создаём экземпляр PrismaClient и передаём в него наш адаптер.
// Теперь Prisma будет использовать этот пул соединений для работы с PostgreSQL.
const prisma = new PrismaClient({ adapter });

// Экспортируем созданный объект prisma для использования в коде
export default prisma;