const { Router } = require("express");
const { createTodoController } = require("../controllers/todo-controller");
const { createAuthenticate } = require("../middlewares/authenticate");

function createTodoRoutes(deps) {
  const router = Router();
  const controller = createTodoController(deps);
  const authenticate = createAuthenticate(deps);

  router.use(authenticate);
  router.get("/", controller.listTodos);
  router.post("/", controller.createTodo);
  router.patch("/:todoId", controller.updateTodo);
  router.delete("/:todoId", controller.deleteTodo);

  return router;
}

module.exports = {
  createTodoRoutes,
};
