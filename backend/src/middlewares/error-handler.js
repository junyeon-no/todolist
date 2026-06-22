const { isAppError } = require("../utils/errors");

function notFoundHandler(_req, _res, next) {
  const error = new Error("Not Found");
  error.statusCode = 404;
  error.code = "NOT_FOUND";
  next(error);
}

function errorHandler(error, _req, res, _next) {
  if (isAppError(error)) {
    return res.status(error.statusCode).json({
      code: error.code,
      message: error.message,
    });
  }

  const statusCode = error.statusCode || 500;
  const code = error.code || "INTERNAL_SERVER_ERROR";
  const message =
    statusCode === 500 ? "서버 내부 오류가 발생했습니다." : error.message;

  return res.status(statusCode).json({
    code,
    message,
  });
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
