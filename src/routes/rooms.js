// Импорт Router из Express для создания маршрутизатора
import { Router } from 'express'
// Импорт контроллера для работы с сообщениями
import * as messageController from '../controllers/messageController.js'
// Импорт middleware для проверки аутентификации
import authenticate from '../middleware/authenticate.js'
// Импорт middleware для валидации данных
import { validate } from '../validators/auth.js'
// Импорт схемы валидации для создания сообщения
import { createMessageSchema } from '../validators/message.js'

// Создание экземпляра роутера
const router = Router()

// GET /:id/messages - получение всех сообщений в комнате по ID комнаты
// authenticate - проверка аутентификации пользователя
router.get('/:id/messages', authenticate, messageController.getMessages)

// POST /:id/messages - создание нового сообщения в комнате по ID комнаты
// authenticate - проверка аутентификации
// validate(createMessageSchema) - валидация тела запроса
router.post('/:id/messages', authenticate, validate(createMessageSchema), messageController.createMessage)

// Экспорт роутера
export default router