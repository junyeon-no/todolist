function createTodoController({ todoService }) {
  return {
    listTodos: async (req, res, next) => {
      try {
        const result = await todoService.listTodos(req.user.id);
        res.status(200).json(result);
      } catch (error) {
        next(error);
      }
    },
    createTodo: async (req, res, next) => {
      try {
        const result = await todoService.createTodo(req.user.id, req.body || {});
        res.status(201).json(result);
      } catch (error) {
        next(error);
      }
    },
    updateTodo: async (req, res, next) => {
      try {
        const result = await todoService.updateTodo(
          req.user.id,
          req.params.todoId,
          req.body || {},
        );
        res.status(200).json(result);
      } catch (error) {
        next(error);
      }
    },
    deleteTodo: async (req, res, next) => {
      try {
        await todoService.deleteTodo(req.user.id, req.params.todoId);
        res.status(204).send();
      } catch (error) {
        next(error);
      }
    },
  };
}

module.exports = {
  createTodoController,
};
