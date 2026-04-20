// Импорт Express фреймворка
import express from 'express'
// Импорт middleware Helmet для защиты заголовков HTTP
import helmet from 'helmet'
// Импорт middleware CORS для настройки cross-origin запросов
import cors from 'cors'
// Импорт middleware для ограничения количества запросов (rate limiting)
import rateLimit from 'express-rate-limit'
// Импорт конфигурации приложения
import config from './config.js'
// Импорт middleware для обработки ошибок
import errorHandler from './middleware/errorHandler.js'
// Импорт роутов для аутентификации
import authRouter from './routes/auth.js'
// Импорт роутов для работы с комнатами
import roomsRouter from './routes/rooms.js'
// Импорт роутов для работы с сообщениями
import messagesRouter from './routes/messages.js'
// Импорт Swagger документации
import { swaggerUi, spec } from '../docs/swagger.js'

// Создание Express приложения
const app = express()

// Создание лимитера для ограничения запросов
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 минут в миллисекундах
  max: 100, // Максимум 100 запросов с одного IP
})

// Применение middleware Helmet для безопасности
app.use(helmet())
// Применение CORS с настройками из конфига
app.use(cors(config.cors))
// Парсинг JSON в теле запроса
app.use(express.json())
// Применение лимитера ко всем запросам
app.use(limiter)

// Подключение роутов аутентификации
app.use('/api/auth', authRouter)
// Подключение роутов для работы с комнатами
app.use('/api/rooms', roomsRouter)
// Подключение роутов для работы с сообщениями
app.use('/api/rooms', messagesRouter)
// Подключение Swagger UI для документации API
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(spec))

// Применение middleware обработки ошибок (должно быть последним)
app.use(errorHandler)

// Экспорт приложения
export default app