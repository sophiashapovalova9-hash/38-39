// Импорт сервисов для работы с сообщениями
import * as messageService from '../services/messageService.js'

// Контроллер получения всех сообщений комнаты
export async function getMessages(req, res, next) {
  try {
    // Получаем все сообщения для комнаты по ID из параметров запроса
    const messages = await messageService.getMessages(req.params.id)
    // Возвращаем сообщения с кодом 200
    res.status(200).json({ messages })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер создания нового сообщения
export async function createMessage(req, res, next) {
  try {
    // Создаем новое сообщение с параметрами:
    const message = await messageService.createMessage(
      req.params.id,        // ID комнаты из параметров URL
      req.user.sub,         // ID текущего пользователя из токена
      req.body.content      // Текст сообщения из тела запроса
    )
    // Возвращаем созданное сообщение с кодом 201
    res.status(201).json({ message })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}