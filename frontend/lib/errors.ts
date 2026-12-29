import { isAxiosError } from "axios";

// Загальні помилки
const SERVICE_UNAVAILABLE = "Виникла помилка. Спробуйте пізніше";
const FIELDS_ERROR = "Перевірте правильність заповнення полів";
const USER_EMAIL_EXISTS = "Користувач із таким email вже існує";

// Авторизація
const AUTH_ERROR_MESSAGES: Record<number, string> = {
  401: "Невірний email або пароль",
  403: "Недійсний код запрошення або немає доступу",
  409: USER_EMAIL_EXISTS,
  422: FIELDS_ERROR,
};

export function getAuthErrorMessage(error: unknown): string {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return (status && AUTH_ERROR_MESSAGES[status]) || SERVICE_UNAVAILABLE;
}

// Операції з учасниками
const MEMBER_ERROR_MESSAGES: Record<number, string> = {
  400: "Обрана роль, статус або гурток більше не існує. Оновіть сторінку",
  409: USER_EMAIL_EXISTS,
  422: FIELDS_ERROR,
};

export function getMemberErrorMessage(error: unknown): string {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return (status && MEMBER_ERROR_MESSAGES[status]) || SERVICE_UNAVAILABLE;
}
