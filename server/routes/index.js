import express from "express";
import { Dashboard } from "../controllers/dashboardController.js";
import { AuthController } from "../controllers/authController.js";
import { authenticateToken } from "../middleware/crypto.js";

const router = express.Router();

// Роуты для авторизации (публичные)
router.post("/auth/register", AuthController.register);
router.post("/auth/login", AuthController.login);
router.post("/auth/refresh", AuthController.refresh);

// Роут для дашборда (защищенный)
router.get("/dashboard", authenticateToken, Dashboard.getDashboard);

export default router;
