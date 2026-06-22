const cors = require("cors");
const express = require("express");
const swaggerUi = require("swagger-ui-express");
const { openApiSpec } = require("./docs/swagger");
const { errorHandler, notFoundHandler } = require("./middlewares/error-handler");
const { createAuthRoutes } = require("./routes/auth-routes");
const { createTodoRoutes } = require("./routes/todo-routes");

function createApp(deps) {
  const app = express();

  app.use(
    cors({
      origin: deps.corsOrigin,
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({ status: "ok" });
  });

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));
  app.use("/api/auth", createAuthRoutes(deps));
  app.use("/api/todos", createTodoRoutes(deps));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = {
  createApp,
};
