// Импорт клиента Prisma для работы с базой данных
import prisma from '../prisma/prismaClient.js'
// Импорт класса для обработки ошибок
import AppError from '../utils/appError.js'

// Вспомогательная функция для поиска пользователя по Supabase ID
async function getUserBySupabaseId(supabaseId) {
  // Поиск пользователя в базе по уникальному Supabase ID
  const user = await prisma.user.findUnique({ where: { supabaseId } })
  // Если пользователь не найден - выбрасываем ошибку 404
  if (!user) throw new AppError('Пользователь не найден', 404)
  return user
}

// Функция получения всех сообщений комнаты
export async function getMessages(roomId) {
  // Проверяем существование комнаты
  const room = await prisma.room.findUnique({ where: { id: roomId } })
  // Если комната не найдена - выбрасываем ошибку 404
  if (!room) throw new AppError('Комната не найдена', 404)

  // Получаем все сообщения для указанной комнаты
  return prisma.message.findMany({
    where: { roomId },                    // Фильтр по ID комнаты
    orderBy: { createdAt: 'asc' },        // Сортировка по дате создания (старые сверху)
    include: { 
      sender: { 
        select: { id: true, name: true, email: true }  // Включаем данные отправителя
      } 
    },
  })
}

// Функция создания нового сообщения
export async function createMessage(roomId, supabaseId, content) {
  // Получаем текущего пользователя
  const user = await getUserBySupabaseId(supabaseId)
  
  // Проверяем, является ли пользователь участником комнаты
  const member = await prisma.roomMember.findUnique({
    where: { userId_roomId: { userId: user.id, roomId } },
  })
  // Если пользователь не состоит в комнате - выбрасываем ошибку 403
  if (!member) throw new AppError('Вы не являетесь участником этой комнаты', 403)

  // Создаем новое сообщение в базе данных
  return prisma.message.create({
    data: { roomId, senderId: user.id, content },  // Данные сообщения
    include: { 
      sender: { 
        select: { id: true, name: true, email: true }  // Включаем данные отправителя
      } 
    },
  })
}