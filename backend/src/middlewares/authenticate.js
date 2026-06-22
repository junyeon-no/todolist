const { AppError } = require("../utils/errors");

function createAuthenticate({ authUtils }) {
  return (req, _res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader?.startsWith("Bearer ")) {
        throw new AppError(401, "UNAUTHORIZED", "유효한 인증 토큰이 필요합니다.");
      }

      const token = authHeader.slice("Bearer ".length).trim();

      if (!token) {
        throw new AppError(401, "UNAUTHORIZED", "유효한 인증 토큰이 필요합니다.");
      }

      const payload = authUtils.verifyAccessToken(token);

      req.user = {
        id: payload.sub,
        email: payload.email,
      };

      next();
    } catch (_error) {
      next(new AppError(401, "UNAUTHORIZED", "유효한 인증 토큰이 필요합니다."));
    }
  };
}

module.exports = {
  createAuthenticate,
};
