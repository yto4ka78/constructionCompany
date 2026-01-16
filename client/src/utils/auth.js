/**
 * Утилиты для работы с авторизацией на клиенте
 */

/**
 * Получает значение cookie по имени
 * @param {string} name - Имя cookie
 * @returns {string|null} Значение cookie или null
 */
export function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
}

/**
 * Проверяет, авторизован ли пользователь
 * @returns {boolean} true если есть XSRF-TOKEN в cookies (access_token имеет httpOnly и недоступен через JS)
 */
export function isAuthenticated() {
  // Проверяем XSRF-TOKEN, так как access_token имеет httpOnly: true и недоступен через JavaScript
  // XSRF-TOKEN устанавливается только при успешном логине
  return !!getCookie("XSRF-TOKEN");
}

/**
 * Получает XSRF токен из cookies
 * @returns {string|null} XSRF токен или null
 */
export function getXSRFToken() {
  return getCookie("XSRF-TOKEN");
}

/**
 * Выход из системы (очистка данных)
 */
export function logout() {
  // Очищаем localStorage
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  // Cookies будут очищены сервером при выходе
  // Или можно удалить их вручную, но лучше через API endpoint
  window.location.href = "/login";
}
