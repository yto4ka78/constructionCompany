import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware для парсинга JSON и cookies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API роуты (должны быть перед статическими файлами)
app.use("/api", routes);

// Путь к статическим файлам клиента
const clientDistPath = path.join(__dirname, "..", "client", "dist");

app.use(express.static(clientDistPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(clientDistPath, "index.html"));
});

app.listen(PORT, async () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log(`📁 Статические файлы из: ${clientDistPath}`);

  // Импортируем prisma для проверки подключения при старте сервера
  try {
    const prisma = (await import("./utils/prisma.js")).default;
    await prisma.$connect();
    console.log("✅ База данных готова к работе");
  } catch (error) {
    console.error(
      "⚠️  Предупреждение: проблемы с подключением к БД при старте сервера"
    );
    console.error(error.message);
  }
});
