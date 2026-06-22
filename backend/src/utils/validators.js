const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

const { AppError } = require("./errors");

function normalizeEmail(email) {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

function assertValidEmail(email, message) {
  if (!EMAIL_REGEX.test(email)) {
    throw new AppError(400, "VALIDATION_ERROR", message);
  }
}

function assertValidPassword(password, message) {
  if (typeof password !== "string" || password.trim().length < 8) {
    throw new AppError(400, "VALIDATION_ERROR", message);
  }
}

function validateAuthInput(email, password, message) {
  const normalizedEmail = normalizeEmail(email);
  assertValidEmail(
    normalizedEmail,
    message ?? "이메일 형식 또는 비밀번호 형식이 올바르지 않습니다.",
  );
  assertValidPassword(
    password,
    message ?? "이메일 형식 또는 비밀번호 형식이 올바르지 않습니다.",
  );

  return {
    email: normalizedEmail,
    password: password.trim(),
  };
}

function validateTodoTitle(title) {
  if (typeof title !== "string") {
    throw new AppError(400, "VALIDATION_ERROR", "title은 공백일 수 없습니다.");
  }

  const normalizedTitle = title.trim();

  if (!normalizedTitle) {
    throw new AppError(400, "VALIDATION_ERROR", "title은 공백일 수 없습니다.");
  }

  if (normalizedTitle.length > 255) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "title은 255자를 초과할 수 없습니다.",
    );
  }

  return normalizedTitle;
}

function validateTodoId(todoId) {
  if (!UUID_REGEX.test(todoId)) {
    throw new AppError(400, "VALIDATION_ERROR", "todoId는 유효한 UUID여야 합니다.");
  }

  return todoId;
}

function validateTodoCompletion(value) {
  if (typeof value !== "boolean") {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "isCompleted는 boolean 값이어야 합니다.",
    );
  }

  return value;
}

module.exports = {
  normalizeEmail,
  validateAuthInput,
  validateTodoTitle,
  validateTodoId,
  validateTodoCompletion,
};
