const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

function createAuthUtils(jwtSecret) {
  if (!jwtSecret) {
    throw new Error("JWT_SECRET is required.");
  }

  return {
    hashPassword(password) {
      return bcrypt.hash(password, 10);
    },
    comparePassword(password, hashedPassword) {
      return bcrypt.compare(password, hashedPassword);
    },
    signAccessToken(user) {
      return jwt.sign(
        {
          sub: user.id,
          email: user.email,
        },
        jwtSecret,
        { expiresIn: "7d" },
      );
    },
    verifyAccessToken(token) {
      return jwt.verify(token, jwtSecret);
    },
  };
}

module.exports = {
  createAuthUtils,
};
