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

// Функция получения всех комнат
export async function getRooms() {
  // Поиск всех комнат, сортировка по дате создания (новые сверху)
  return prisma.room.findMany({
    orderBy: { createdAt: 'desc' },
  })
}

// Функция получения комнаты по ID
export async function getRoomById(id) {
  // Поиск комнаты по уникальному ID
  const room = await prisma.room.findUnique({ where: { id } })
  // Если комната не найдена - выбрасываем ошибку 404
  if (!room) throw new AppError('Комната не найдена', 404)
  return room
}

// Функция создания новой комнаты
export async function createRoom(name, supabaseId) {
  // Получаем текущего пользователя
  const user = await getUserBySupabaseId(supabaseId)
  // Проверяем, не существует ли уже комната с таким названием
  const existing = await prisma.room.findUnique({ where: { name } })
  // Если комната существует - выбрасываем ошибку 400
  if (existing) throw new AppError('Комната с таким названием уже существует', 400)
  
  // Создаем новую комнату в базе данных
  const room = await prisma.room.create({ data: { name } })
  
  // Создаем запись о членстве создателя в этой комнате
  await prisma.roomMember.create({ data: { roomId: room.id, userId: user.id } })
  
  return room
}

// Функция удаления комнаты
export async function deleteRoom(id) {
  // Проверяем существование комнаты
  const room = await prisma.room.findUnique({ where: { id } })
  // Если комната не найдена - ошибка 404
  if (!room) throw new AppError('Комната не найдена', 404)
  
  // Удаляем комнату из базы данных
  await prisma.room.delete({ where: { id } })
}

// Функция присоединения к комнате
export async function joinRoom(roomId, supabaseId) {
  // Получаем текущего пользователя
  const user = await getUserBySupabaseId(supabaseId)
  // Проверяем существование комнаты
  const room = await prisma.room.findUnique({ where: { roomId } })
  // Если комната не найдена - ошибка 404
  if (!room) throw new AppError('Комната не найдена', 404)

  // Проверяем, не состоит ли пользователь уже в этой комнате
  const existing = await prisma.roomMember.findUnique({
    where: { userId_roomId: { userId: user.id, roomId } },
  })
  // Если пользователь уже в комнате - ошибка 400
  if (existing) throw new AppError('Вы уже в этой комнате', 400)

  // Создаем запись о вступлении пользователя в комнату
  return prisma.roomMember.create({ data: { roomId, userId: user.id } })
}

// Функция выхода из комнаты
export async function leaveRoom(roomId, supabaseId) {
  // Получаем текущего пользователя
  const user = await getUserBySupabaseId(supabaseId)
  // Ищем запись о членстве пользователя в комнате
  const member = await prisma.roomMember.findUnique({
    where: { userId_roomId: { userId: user.id, roomId } },
  })
  // Если запись не найдена (пользователь не в комнате) - ошибка 400
  if (!member) throw new AppError('Вы не в этой комнате', 400)
  
  // Удаляем запись о членстве
  await prisma.roomMember.delete({ where: { userId_roomId: { userId: user.id, roomId } } })
}