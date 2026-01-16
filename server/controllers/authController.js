import prisma from "../utils/prisma.js";
import bcrypt from "bcryptjs";
import {
  createAccessToken,
  createRefreshToken,
  createXSRFToken,
  setTokenCookies,
  verifyRefreshToken,
} from "../middleware/crypto.js";

export class AuthController {
  /**
   * Авторизация пользователя
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Валидация входных данных
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email et mot de passe sont requis",
        });
      }

      // Поиск пользователя в базе данных
      const user = await prisma.user.findUnique({
        where: { email },
      });

      // Проверка существования пользователя
      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Email ou mot de passe incorrect",
        });
      }

      // Проверка пароля (сравнение с зашифрованным паролем)
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({
          success: false,
          message: "Email ou mot de passe incorrect",
        });
      }

      // Создаем токены
      const accessToken = createAccessToken({
        userId: user.id,
        email: user.email,
      });
      const refreshToken = createRefreshToken({
        userId: user.id,
        email: user.email,
      });
      const xsrfToken = createXSRFToken();

      // Устанавливаем cookies
      setTokenCookies(res, accessToken, refreshToken, xsrfToken);

      // Успешная авторизация
      res.status(200).json({
        success: true,
        message: "Connexion réussie",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Erreur lors de la connexion",
        error: error.message,
      });
    }
  }

  /**
   * Обновление access token через refresh token
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  static async refresh(req, res) {
    try {
      // Получаем refresh token из cookies
      const refreshToken = req.cookies?.refresh_token;

      if (!refreshToken) {
        return res.status(401).json({
          success: false,
          message: "Refresh token отсутствует",
        });
      }

      // Проверяем refresh token
      const decoded = verifyRefreshToken(refreshToken);

      if (!decoded) {
        return res.status(403).json({
          success: false,
          message: "Refresh token недействителен или истек",
        });
      }

      // Создаем новый access token и XSRF token
      const accessToken = createAccessToken({
        userId: decoded.userId,
        email: decoded.email,
      });
      const xsrfToken = createXSRFToken();

      // Обновляем cookies (refresh token остается тот же)
      res.cookie("access_token", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 15 * 60 * 1000, // 15 минут
      });

      res.cookie("XSRF-TOKEN", xsrfToken, {
        httpOnly: false,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 дней
      });

      res.status(200).json({
        success: true,
        message: "Token обновлен",
      });
    } catch (error) {
      console.error("Refresh error:", error);
      res.status(500).json({
        success: false,
        message: "Erreur lors du rafraîchissement du token",
        error: error.message,
      });
    }
  }

  /**
   * Регистрация нового пользователя
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   */
  static async register(req, res) {
    try {
      const { email, password } = req.body;

      // Валидация входных данных
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: "Email et mot de passe sont requis",
        });
      }

      // Проверка минимальной длины пароля
      if (password.length < 6) {
        return res.status(400).json({
          success: false,
          message: "Le mot de passe doit contenir au moins 6 caractères",
        });
      }

      // Проверка формата email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({
          success: false,
          message: "Format d'email invalide",
        });
      }

      // Проверка, существует ли уже пользователь с таким email
      const existingUser = await prisma.user.findUnique({
        where: { email },
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Un utilisateur avec cet email existe déjà",
        });
      }

      // Шифрование пароля
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Создание нового пользователя
      const newUser = await prisma.user.create({
        data: {
          email,
          password: hashedPassword,
        },
      });

      // Успешная регистрация
      res.status(201).json({
        success: true,
        message: "Inscription réussie",
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
        },
      });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({
        success: false,
        message: "Erreur lors de l'inscription",
        error: error.message,
      });
    }
  }
}
