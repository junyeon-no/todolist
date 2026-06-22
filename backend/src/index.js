const { createApp } = require("./app");
const { createDb, createPool } = require("./db/pool");
const { createAuthService } = require("./services/auth-service");
const { createTodoService } = require("./services/todo-service");
const { createAuthUtils } = require("./utils/auth");
const { loadEnv } = require("./utils/env");

async function bootstrap() {
  const env = loadEnv();
  const pool = createPool(env.databaseUrl);
  const db = createDb(pool);
  const authUtils = createAuthUtils(env.jwtSecret);

  const app = createApp({
    corsOrigin: env.corsOrigin,
    authUtils,
    authService: createAuthService({ db, authUtils }),
    todoService: createTodoService({ db }),
  });

  const server = app.listen(env.port, () => {
    console.log(`Backend server listening on port ${env.port}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await db.end();
      process.exit(0);
    });
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

bootstrap().catch((error) => {
  console.error(error);
  process.exit(1);
});
