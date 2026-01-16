import jwt from "jsonwebtoken";
import crypto from "crypto";

// Секретные ключи (в production должны быть в .env)
const ACCESS_TOKEN_SECRET =
  process.env.ACCESS_TOKEN_SECRET || "your-access-token-secret-key";
const REFRESH_TOKEN_SECRET =
  process.env.REFRESH_TOKEN_SECRET || "your-refresh-token-secret-key";
const XSRF_TOKEN_SECRET =
  process.env.XSRF_TOKEN_SECRET || "your-xsrf-token-secret-key";

const isProduction = process.env.NODE_ENV === "production";

/**
 * Создает access token (15 минут)
 * @param {Object} payload - Данные для токена (например, userId, email)
 * @returns {string} Access token
 */
export function createAccessToken(payload) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });
}

/**
 * Создает refresh token (7 дней)
 * @param {Object} payload - Данные для токена (например, userId)
 * @returns {string} Refresh token
 */
export function createRefreshToken(payload) {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });
}

/**
 * Создает XSRF токен (7 дней)
 * @returns {string} XSRF token
 */
export function createXSRFToken() {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Проверяет access token
 * @param {string} token - Access token
 * @returns {Object|null} Расшифрованные данные токена или null при ошибке
 */
export function verifyAccessToken(token) {
  try {
    return jwt.verify(token, ACCESS_TOKEN_SECRET);
  } catch (error) {
    return null;
  }
}

/**
 * Проверяет refresh token
 * @param {string} token - Refresh token
 * @returns {Object|null} Расшифрованные данные токена или null при ошибке
 */
export function verifyRefreshToken(token) {
  try {
    return jwt.verify(token, REFRESH_TOKEN_SECRET);
  } catch (error) {
    return null;
  }
}

/**
 * Устанавливает cookies для токенов
 * @param {Object} res - Express response object
 * @param {string} accessToken - Access token
 * @param {string} refreshToken - Refresh token
 * @param {string} xsrfToken - XSRF token
 */
export function setTokenCookies(res, accessToken, refreshToken, xsrfToken) {
  // Access token cookie (15 минут)
  res.cookie("access_token", accessToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 15 * 60 * 1000, // 15 минут
  });

  // Refresh token cookie (7 дней)
  res.cookie("refresh_token", refreshToken, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    path: "/api/auth/refresh",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней
  });

  // XSRF token cookie (7 дней, НЕ HttpOnly)
  res.cookie("XSRF-TOKEN", xsrfToken, {
    httpOnly: false,
    secure: isProduction,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней
  });
}

/**
 * Middleware для проверки access token и XSRF токена
 * Используется для защиты роутов (например, /dashboard)
 */
export function authenticateToken(req, res, next) {
  // Получаем access token из cookies
  const accessToken = req.cookies?.access_token;

  if (!accessToken) {
    return res.status(401).json({
      success: false,
      message: "Access token отсутствует",
    });
  }

  // Проверяем access token
  const decoded = verifyAccessToken(accessToken);
  if (!decoded) {
    return res.status(403).json({
      success: false,
      message: "Access token недействителен или истек",
    });
  }

  // Проверяем XSRF токен для POST, PUT, DELETE запросов
  if (["POST", "PUT", "DELETE", "PATCH"].includes(req.method)) {
    const xsrfToken = req.headers["x-xsrf-token"] || req.headers["xsrf-token"];
    const xsrfCookie = req.cookies?.["XSRF-TOKEN"];

    if (!xsrfToken || !xsrfCookie || xsrfToken !== xsrfCookie) {
      return res.status(403).json({
        success: false,
        message: "XSRF токен недействителен",
      });
    }
  }

  // Добавляем данные пользователя в request
  req.user = decoded;
  next();
}
