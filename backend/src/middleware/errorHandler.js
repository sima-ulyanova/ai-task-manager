const BODY_PARSER_MESSAGES = {
  "entity.parse.failed": "Некорректный JSON в запросе.",
  "entity.too.large": "Слишком большой запрос.",
};

const STATUS_MESSAGES = {
  400: "Некорректный запрос.",
  404: "Не найдено.",
  413: "Слишком большой запрос.",
};

const getStatus = (error) => {
  const raw = error.status ?? error.statusCode;
  return Number.isInteger(raw) && raw >= 400 && raw <= 599 ? raw : 500;
};

const getMessage = (error, status) => {
  if (status >= 500) return "Внутренняя ошибка сервера.";
  if (BODY_PARSER_MESSAGES[error.type]) return BODY_PARSER_MESSAGES[error.type];
  if (error.expose && error.message) return error.message;
  return STATUS_MESSAGES[status] ?? "Ошибка запроса.";
};

export const notFound = (_req, res) => {
  res.status(404).json({ error: "Маршрут не найден." });
};

export const errorHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);

  const status = getStatus(error);
  if (status >= 500) console.error(error);

  res.status(status).json({ error: getMessage(error, status) });
};
