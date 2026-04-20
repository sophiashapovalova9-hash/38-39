// Данный файл отвечает за централизованную конфигурацию приложения — он собирает все
// основные настройки (порт, доступ к Supabase, CORS и окружение) в одном месте,
// чтобы их удобно было использовать по всему проекту.
import 'dotenv/config'

const config = {
  // Все остальные переменные сохраняются такими же, как и были в предыдущих проектах.
  port: process.env.PORT || 3000,

  // Важное отличие — блок supabase содержит настройки для подключения к Supabase.
  // Оба значения берутся из переменных окружения, чтобы не хранить их прямо в коде.
  supabase: {
    // url — это адрес проекта
    url: process.env.SUPABASE_URL,
    // anonKey — публичный ключ доступа
    anonKey: process.env.SUPABASE_ANON_KEY,
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },

  nodeEnv: process.env.NODE_ENV || 'development',
}

export default config