// Импорт необходимых функций из библиотеки jose для работы с JWT
import { createRemoteJWKSet, jwtVerify } from "jose";
import config from "../config.js";
import AppError from "../utils/appError.js";

// Создание набора ключей JWKS для проверки JWT токенов от Supabase
const JWKS = createRemoteJWKSet(
  new URL(`${config.supabase.url}/auth/v1/.well-known/jwks.json`),
);

// URL издателя токенов (issuer)
const ISSUER = `${config.supabase.url}/auth/v1`;

// Middleware для аутентификации запросов
export default async function authenticate(req, res, next) {
  // Получаем заголовок Authorization из запроса
  const authHeader = req.headers.authorization;

  // Проверяем наличие заголовка и префикса "Bearer "
  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Вы не авторизованы", 401));
  }

  // Извлекаем токен (убираем "Bearer " и пробелы)
  const token = authHeader.slice(7).trim();

  try {
    // Проверяем валидность JWT токена
    const { payload } = await jwtVerify(token, JWKS, {
      issuer: ISSUER,
      audience: "authenticated",
    });

    // Сохраняем данные пользователя из токена в запрос
    req.user = payload;
    next();
  } catch (err) {
    // Логируем ошибку и возвращаем сообщение о невалидном токене
    console.error("JWT verify error:", err?.message);
    return next(new AppError("Недействительный или истёкший токен", 401));
  }
}