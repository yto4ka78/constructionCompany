import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

// Проверяем наличие DATABASE_URL
const dbUrl = process.env.DATABASE_URL;
if (!dbUrl) {
  throw new Error("DATABASE_URL environment variable is not set");
}

// Исправляем формат connection string для MariaDB (убираем двойное двоеточие при пустом пароле)
let connectionString = dbUrl;
if (connectionString.startsWith("mysql://")) {
  // Конвертируем mysql:// в mariadb://
  connectionString = connectionString.replace(/^mysql:\/\//, "mariadb://");
}
// Убираем двоеточие перед @ если пароль пустой (например: mariadb://root:@... -> mariadb://root@...)
connectionString = connectionString.replace(/:@/g, "@");

// Создаем адаптер с connection string
const adapter = new PrismaMariaDb(connectionString);

// Инициализируем PrismaClient с адаптером
const prisma = new PrismaClient({
  adapter,
  log: ["query", "error", "warn"],
});

// Функция для проверки подключения к базе данных
async function checkDatabaseConnection() {
  try {
    console.log("🔌 Проверка подключения к базе данных...");
    await prisma.$connect();
    console.log("✅ Подключение к базе данных успешно установлено");

    // Дополнительная проверка - простой запрос
    await prisma.$queryRaw`SELECT 1`;
    console.log("✅ База данных отвечает на запросы");
  } catch (error) {
    console.error("❌ Ошибка подключения к базе данных:", error.message);
    throw error;
  }
}

// Проверяем подключение при инициализации
checkDatabaseConnection().catch((error) => {
  console.error("💥 Критическая ошибка: не удалось подключиться к базе данных");
  console.error(error);
  process.exit(1);
});

// Обработка отключения при завершении процесса
process.on("beforeExit", async () => {
  console.log("🔌 Отключение от базы данных...");
  await prisma.$disconnect();
  console.log("✅ Отключение от базы данных завершено");
});

export default prisma;
