// Middleware для обработки ошибок
const errorHandler = (err, req, res, next) => {
  // Если ошибка операционная (ожидаемая)
  if (err.isOperational) {
    // Возвращаем клиенту соответствующий статус и сообщение
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Логируем непредвиденную ошибку в консоль
  console.error("Необработанная ошибка:", err);
  
  // Возвращаем универсальную ошибку 500 для непредвиденных случаев
  res.status(500).json({
    status: "error",
    message: "Что-то пошло не так. Пожалуйста, попробуйте позже.",
  });
};

export default errorHandler;