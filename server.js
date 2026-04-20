// Импорт dotenv для загрузки переменных окружения из .env файла
import 'dotenv/config'
// Импорт Express приложения
import app from './src/app.js'
// Импорт конфигурации приложения
import config from './src/config.js'

// Асинхронная функция для запуска сервера
const startServer = async () => {
  try {
    // Запуск сервера на указанном порту из конфигурации
    app.listen(config.port, () => {
      // Вывод сообщения об успешном запуске сервера
      console.log(`Сервер запущен на порту http://localhost:${config.port}`)
      // Вывод сообщения о доступности документации API
      console.log(
        `Документация доступна на http://localhost:${config.port}/api/docs`
      )
    })
  } catch (err) {
    // Обработка ошибок при запуске сервера
    console.error('Не удалось запустить сервер:', err)
  }
}

// Вызов функции запуска сервера
startServer()