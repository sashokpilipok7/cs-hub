import { isAxiosError } from "axios";
import { UNIVERSITY_EMAIL_DOMAIN } from "@/constants";
import { EMAIL_PATTERN, PASSWORD_MIN_LENGTH } from "@/constants";

type Nullable<T> = T | null;

export const validateRequired = (value: Nullable<string>): Nullable<string> =>
  value?.trim() ? null : "Обов'язкове поле";

export const validateEmail = (value: string): Nullable<string> =>
  validateRequired(value) ??
  (EMAIL_PATTERN.test(value.trim()) ? null : "Некоректна адреса");

export function validateUniversityEmail(value: string): Nullable<string> {
  const error = validateEmail(value);
  if (error) return error;

  const domain = value.trim().toLowerCase().split("@")[1];
  return domain === UNIVERSITY_EMAIL_DOMAIN ||
    domain.endsWith(`.${UNIVERSITY_EMAIL_DOMAIN}`)
    ? null
    : `Потрібна адреса, що закінчується на ${UNIVERSITY_EMAIL_DOMAIN}`;
}

export const validateNewPassword = (value: string): Nullable<string> =>
  value.length >= PASSWORD_MIN_LENGTH
    ? null
    : `Щонайменше ${PASSWORD_MIN_LENGTH} символів`;

const ERROR_MESSAGES: Record<number, string> = {
  401: "Невірний email або пароль",
  403: "Недійсний код запрошення або немає доступу",
  409: "Користувач із таким email вже існує",
  422: "Перевірте правильність заповнення полів",
};

export function getAuthErrorMessage(error: unknown): string {
  const status = isAxiosError(error) ? error.response?.status : undefined;
  return (
    (status && ERROR_MESSAGES[status]) ||
    "Сервіс тимчасово недоступний. Спробуйте пізніше"
  );
}
