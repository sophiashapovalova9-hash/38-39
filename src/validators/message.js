// Импорт библиотеки Zod для валидации данных
import { z } from 'zod'

// Схема валидации для создания нового сообщения
export const createMessageSchema = z.object({
  // Текст сообщения: строка от 1 до 200 символов
  content: z.string().min(1).max(200),
})