// Импорт сервисов для работы с комнатами
import * as roomService from '../services/roomService.js'

// Контроллер получения всех комнат
export async function getRooms(req, res, next) {
  try {
    // Получаем список всех комнат из сервиса
    const rooms = await roomService.getRooms()
    // Возвращаем комнаты с кодом 200
    res.status(200).json({ rooms })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер получения комнаты по ID
export async function getRoomById(req, res, next) {
  try {
    // Получаем комнату по ID из параметров запроса
    const room = await roomService.getRoomById(req.params.id)
    // Возвращаем комнату с кодом 200
    res.status(200).json({ room })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер создания новой комнаты
export async function createRoom(req, res, next) {
  try {
    // Создаем комнату с именем из тела запроса и ID пользователя
    const room = await roomService.createRoom(req.body.name, req.user.sub)
    // Возвращаем созданную комнату с кодом 201
    res.status(201).json({ room })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер удаления комнаты
export async function deleteRoom(req, res, next) {
  try {
    // Удаляем комнату по ID из параметров запроса
    await roomService.deleteRoom(req.params.id)
    // Возвращаем успешный ответ с кодом 204 (без содержимого)
    res.status(204).send()
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер присоединения к комнате
export async function joinRoom(req, res, next) {
  try {
    // Присоединяем текущего пользователя к комнате по ID
    await roomService.joinRoom(req.params.id, req.user.sub)
    // Возвращаем сообщение об успешном входе в комнату
    res.status(200).json({ message: 'Вы вошли в комнату' })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер выхода из комнаты
export async function leaveRoom(req, res, next) {
  try {
    // Выходим текущего пользователя из комнаты по ID
    await roomService.leaveRoom(req.params.id, req.user.sub)
    // Возвращаем сообщение об успешном выходе из комнаты
    res.status(200).json({ message: 'Вы покинули комнату' })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}