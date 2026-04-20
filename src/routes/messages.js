// Импорт Router из Express для создания маршрутизатора
import { Router } from 'express'
// Импорт контроллера для работы с комнатами
import * as roomController from '../controllers/roomController.js'
// Импорт middleware для проверки аутентификации
import authenticate from '../middleware/authenticate.js'
// Импорт middleware для валидации данных
import { validate } from '../validators/auth.js'
// Импорт схемы валидации для создания комнаты
import { createRoomSchema } from '../validators/room.js'

// Создание экземпляра роутера
const router = Router()

// GET / - получение списка всех комнат
router.get('/', roomController.getRooms)

// GET /:id - получение комнаты по ID
router.get('/:id', roomController.getRoomById)

// POST / - создание новой комнаты
// authenticate - проверка аутентификации
// validate(createRoomSchema) - валидация данных запроса
router.post('/', authenticate, validate(createRoomSchema), roomController.createRoom)

// DELETE /:id - удаление комнаты по ID
// authenticate - проверка аутентификации
router.delete('/:id', authenticate, roomController.deleteRoom)

// POST /:id/join - присоединение к комнате по ID
// authenticate - проверка аутентификации
router.post('/:id/join', authenticate, roomController.joinRoom)

// DELETE /:id/leave - выход из комнаты по ID
// authenticate - проверка аутентификации
router.delete('/:id/leave', authenticate, roomController.leaveRoom)

// Экспорт роутера
export default router