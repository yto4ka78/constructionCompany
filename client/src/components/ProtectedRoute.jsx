import { Navigate } from "react-router-dom";
import { isAuthenticated } from "../utils/auth";

/**
 * Компонент для защиты роутов
 * Перенаправляет на /login если пользователь не авторизован
 */
const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
