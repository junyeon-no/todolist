const { AppError } = require("../utils/errors");
const { serializeTodo } = require("../utils/serializers");
const {
  validateTodoCompletion,
  validateTodoId,
  validateTodoTitle,
} = require("../utils/validators");

function createTodoService({ db }) {
  return {
    async listTodos(userId) {
      const result = await db.query(
        `
          select id, user_id, title, is_completed, created_at, updated_at
          from public.todos
          where user_id = $1
          order by created_at desc
        `,
        [userId],
      );

      return {
        items: result.rows.map(serializeTodo),
        totalCount: result.rowCount,
      };
    },

    async createTodo(userId, { title }) {
      const validatedTitle = validateTodoTitle(title);
      const result = await db.query(
        `
          insert into public.todos (user_id, title)
          values ($1, $2)
          returning id, user_id, title, is_completed, created_at, updated_at
        `,
        [userId, validatedTitle],
      );

      return {
        item: serializeTodo(result.rows[0]),
      };
    },

    async updateTodo(userId, todoId, { isCompleted }) {
      const validatedTodoId = validateTodoId(todoId);
      const validatedCompletion = validateTodoCompletion(isCompleted);

      const result = await db.query(
        `
          update public.todos
          set is_completed = $3
          where id = $1 and user_id = $2
          returning id, user_id, title, is_completed, created_at, updated_at
        `,
        [validatedTodoId, userId, validatedCompletion],
      );

      if (result.rowCount === 0) {
        throw new AppError(404, "TODO_NOT_FOUND", "해당 할 일을 찾을 수 없습니다.");
      }

      return {
        item: serializeTodo(result.rows[0]),
      };
    },

    async deleteTodo(userId, todoId) {
      const validatedTodoId = validateTodoId(todoId);
      const result = await db.query(
        `
          delete from public.todos
          where id = $1 and user_id = $2
          returning id
        `,
        [validatedTodoId, userId],
      );

      if (result.rowCount === 0) {
        throw new AppError(404, "TODO_NOT_FOUND", "해당 할 일을 찾을 수 없습니다.");
      }
    },
  };
}

module.exports = {
  createTodoService,
};
