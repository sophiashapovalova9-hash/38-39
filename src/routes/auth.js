// Импорт Router из Express для создания маршрутизатора
import { Router } from 'express'
// Импорт контроллера аутентификации
import * as authController from '../controllers/authController.js'
// Импорт middleware для проверки аутентификации
import authenticate from '../middleware/authenticate.js'
// Импорт middleware валидации и схем валидации
import { validate, registerSchema, loginSchema } from '../validators/auth.js'

// Создание экземпляра роутера
const router = Router()

// POST /register - регистрация нового пользователя
// validate(registerSchema) - валидация данных по схеме регистрации
router.post('/register', validate(registerSchema), authController.register)

// POST /login - вход пользователя
// validate(loginSchema) - валидация данных по схеме входа
router.post('/login', validate(loginSchema), authController.login)

// POST /logout - выход пользователя
// authenticate - проверка наличия валидного токена
router.post('/logout', authenticate, authController.logout)

// Экспорт роутера
export default router