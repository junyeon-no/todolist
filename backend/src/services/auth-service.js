const { AppError } = require("../utils/errors");
const { serializeUser } = require("../utils/serializers");
const { validateAuthInput } = require("../utils/validators");

function createAuthService({ db, authUtils }) {
  return {
    async signup({ email, password }) {
      const validated = validateAuthInput(email, password);

      const existingUserResult = await db.query(
        `
          select id
          from public.users
          where email = $1
        `,
        [validated.email],
      );

      if (existingUserResult.rowCount > 0) {
        throw new AppError(409, "EMAIL_ALREADY_EXISTS", "이미 가입된 이메일입니다.");
      }

      const passwordHash = await authUtils.hashPassword(validated.password);
      const insertedUserResult = await db.query(
        `
          insert into public.users (email, password_hash)
          values ($1, $2)
          returning id, email, created_at, updated_at
        `,
        [validated.email, passwordHash],
      );

      const user = serializeUser(insertedUserResult.rows[0]);
      const accessToken = authUtils.signAccessToken(user);

      return {
        message: "회원가입이 완료되었습니다.",
        accessToken,
        user,
      };
    },

    async login({ email, password }) {
      const validated = validateAuthInput(
        email,
        password,
        "이메일과 비밀번호를 모두 입력해야 합니다.",
      );

      const userResult = await db.query(
        `
          select id, email, password_hash, created_at, updated_at
          from public.users
          where email = $1
        `,
        [validated.email],
      );

      if (userResult.rowCount === 0) {
        throw new AppError(
          401,
          "INVALID_CREDENTIALS",
          "이메일 또는 비밀번호가 올바르지 않습니다.",
        );
      }

      const userRow = userResult.rows[0];
      const isPasswordValid = await authUtils.comparePassword(
        validated.password,
        userRow.password_hash,
      );

      if (!isPasswordValid) {
        throw new AppError(
          401,
          "INVALID_CREDENTIALS",
          "이메일 또는 비밀번호가 올바르지 않습니다.",
        );
      }

      const user = serializeUser(userRow);
      const accessToken = authUtils.signAccessToken(user);

      return {
        message: "로그인이 완료되었습니다.",
        accessToken,
        user,
      };
    },
  };
}

module.exports = {
  createAuthService,
};
