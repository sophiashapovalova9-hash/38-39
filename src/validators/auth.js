// Импорт библиотеки Zod для валидации данных
import { z } from "zod";
// Импорт класса для обработки ошибок
import AppError from "../utils/appError.js";

// Middleware функция для валидации данных запроса
export function validate(schema) {
  return (req, res, next) => {
    // Парсинг и валидация тела запроса согласно переданной схеме
    const result = schema.safeParse(req.body);
    
    // Если валидация не прошла успешно
    if (!result.success) {
      // Возвращаем ошибку с сообщением о первой ошибке валидации
      return next(new AppError(result.error.errors[0].message, 400));
    }
    
    // Заменяем тело запроса на валидированные данные
    req.body = result.data;
    next();
  };
}

// Схема валидации для регистрации пользователя
export const registerSchema = z.object({
  email: z.email(),                    // Валидный email (обязательно)
  password: z.string().min(8),         // Строка минимум из 8 символов
  name: z.string().min(1).optional(),  // Имя (необязательное поле, минимум 1 символ)
});

// Схема валидации для входа пользователя
export const loginSchema = z.object({
  email: z.email(),                    // Валидный email (обязательно)
  password: z.string().min(8),         // Строка минимум из 8 символов
});