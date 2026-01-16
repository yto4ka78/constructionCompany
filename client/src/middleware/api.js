import axios from "axios";
import { getXSRFToken } from "../utils/auth.js";

const api = axios.create({
  baseURL: "/api",
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
});

// Interceptor для добавления XSRF токена в заголовки
api.interceptors.request.use(
  (config) => {
    // Добавляем XSRF токен в заголовки для изменяющих запросов
    if (
      ["POST", "PUT", "DELETE", "PATCH"].includes(config.method?.toUpperCase())
    ) {
      const xsrfToken = getXSRFToken();
      if (xsrfToken) {
        config.headers["X-XSRF-TOKEN"] = xsrfToken;
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor для обработки ответов и обновления токенов
let refreshing = null;
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error || {};

    // Обработка 401 - токен истек или недействителен
    if (response?.status === 401 && !config._retry) {
      config._retry = true;

      // Пытаемся обновить access token через refresh token
      try {
        refreshing ??= axios
          .post("/api/auth/refresh", null, { withCredentials: true })
          .finally(() => (refreshing = null));

        await refreshing;

        // Повторяем исходный запрос с новым токеном
        return api(config);
      } catch (refreshError) {
        // Если refresh не удался, перенаправляем на страницу логина
        if (refreshError.response?.status === 401) {
          window.location.href = "/login";
        }
        return Promise.reject(refreshError);
      }
    }

    // Обработка 403 - нет доступа (XSRF токен недействителен и т.д.)
    if (response?.status === 403) {
      // Можно перенаправить на логин или показать сообщение
      console.error("Access forbidden:", response.data?.message);
    }

    return Promise.reject(error);
  }
);

export default api;
