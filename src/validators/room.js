// Импорт библиотеки Zod для валидации данных
import { z } from 'zod'

// Схема валидации для создания новой комнаты
export const createRoomSchema = z.object({
  // Название комнаты: строка от 1 до 100 символов
  name: z.string().min(1).max(100),
})