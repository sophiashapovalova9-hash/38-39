// Импорт клиента Supabase для работы с аутентификацией
import supabase from '../utils/supabase.js'
// Импорт Prisma клиента для работы с базой данных
import prisma from '../prisma/prismaClient.js'
// Импорт класса для обработки ошибок
import AppError from '../utils/appError.js'

// Функция регистрации нового пользователя
export async function register(email, password, name) {
  // Регистрация пользователя через Supabase Auth
  const { data, error } = await supabase.auth.signUp({ email, password })
  // Если ошибка - выбрасываем исключение
  if (error) throw new AppError(error.message, 400)

  // Создание записи пользователя в локальной базе данных
  const user = await prisma.user.create({
    data: {
      supabaseId: data.user.id,        // ID пользователя из Supabase
      email,                            // Email пользователя
      name,                             // Имя пользователя
    },
  })

  // Возвращаем созданного пользователя и сессию
  return { user, session: data.session }
}

// Функция входа пользователя
export async function login(email, password) {
  // Аутентификация пользователя через Supabase
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  // Если ошибка - неверные учетные данные
  if (error) throw new AppError('Неверный электронный адрес или пароль', 401)

  // Возвращаем сессию пользователя
  return { session: data.session }
}

// Функция выхода пользователя (завершение сессии)
export async function logout(accessToken) {
  // Завершение сессии в Supabase
  const { error } = await supabase.auth.signOut(accessToken)
  // Если ошибка - выбрасываем исключение
  if (error) throw new AppError(error.message, 400)
}