const { Router } = require("express");
const { createAuthController } = require("../controllers/auth-controller");

function createAuthRoutes(deps) {
  const router = Router();
  const controller = createAuthController(deps);

  router.post("/signup", controller.signup);
  router.post("/login", controller.login);

  return router;
}

module.exports = {
  createAuthRoutes,
};
