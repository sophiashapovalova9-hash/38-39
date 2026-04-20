// Импорт сервисов аутентификации
import * as authService from '../services/authService.js'

// Контроллер регистрации нового пользователя
export async function register(req, res, next) {
  try {
    // Извлечение данных из тела запроса
    const { email, password, name } = req.body
    // Вызов сервиса регистрации
    const { user, session } = await authService.register(email, password, name)
    // Возврат созданного пользователя и сессии с кодом 201
    res.status(201).json({ user, session })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер входа пользователя
export async function login(req, res, next) {
  try {
    // Извлечение email и пароля из запроса
    const { email, password } = req.body
    // Вызов сервиса входа
    const { session } = await authService.login(email, password)
    // Возврат сессии с кодом 200
    res.status(200).json({ session })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}

// Контроллер выхода пользователя
export async function logout(req, res, next) {
  try {
    // Извлечение токена из заголовка Authorization и вызов сервиса выхода
    await authService.logout(req.headers.authorization.split(' ')[1])
    // Возврат сообщения об успешном выходе
    res.status(200).json({ message: "Выход выполнен" })
  } catch (error) {
    // Передача ошибки в middleware обработки ошибок
    next(error)
  }
}