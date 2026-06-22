const request = require("supertest");
const { AppError } = require("../src/utils/errors");
const { createApp } = require("../src/app");

describe("app routes", () => {
  let authService;
  let todoService;
  let authUtils;
  let app;

  beforeEach(() => {
    authService = {
      signup: vi.fn(),
      login: vi.fn(),
    };
    todoService = {
      listTodos: vi.fn(),
      createTodo: vi.fn(),
      updateTodo: vi.fn(),
      deleteTodo: vi.fn(),
    };
    authUtils = {
      verifyAccessToken: vi.fn(),
    };

    app = createApp({
      corsOrigin: true,
      authService,
      todoService,
      authUtils,
    });
  });

  it("헬스체크를 반환한다", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });

  it("Swagger UI 문서를 반환한다", async () => {
    const response = await request(app).get("/api-docs");

    expect(response.status).toBe(301);
    expect(response.headers.location).toBe("/api-docs/");
  });

  it("Swagger UI HTML을 반환한다", async () => {
    const response = await request(app).get("/api-docs/");

    expect(response.status).toBe(200);
    expect(response.text).toContain("Swagger UI");
  });

  it("회원가입 성공 응답을 반환한다", async () => {
    authService.signup.mockResolvedValue({
      message: "회원가입이 완료되었습니다.",
      accessToken: "token",
      user: {
        id: "user-id",
        email: "user@example.com",
        createdAt: "2026-06-22T14:30:00.000Z",
        updatedAt: "2026-06-22T14:30:00.000Z",
      },
    });

    const response = await request(app)
      .post("/api/auth/signup")
      .send({ email: "user@example.com", password: "Password123!" });

    expect(response.status).toBe(201);
    expect(response.body.accessToken).toBe("token");
  });

  it("로그인 validation error를 반환한다", async () => {
    authService.login.mockRejectedValue(
      new AppError(400, "VALIDATION_ERROR", "이메일과 비밀번호를 모두 입력해야 합니다."),
    );

    const response = await request(app).post("/api/auth/login").send({});

    expect(response.status).toBe(400);
    expect(response.body).toEqual({
      code: "VALIDATION_ERROR",
      message: "이메일과 비밀번호를 모두 입력해야 합니다.",
    });
  });

  it("인증 토큰이 없으면 401을 반환한다", async () => {
    const response = await request(app).get("/api/todos");

    expect(response.status).toBe(401);
    expect(response.body.code).toBe("UNAUTHORIZED");
  });

  it("목록 조회 성공 응답을 반환한다", async () => {
    authUtils.verifyAccessToken.mockReturnValue({
      sub: "user-id",
      email: "user@example.com",
    });
    todoService.listTodos.mockResolvedValue({
      items: [],
      totalCount: 0,
    });

    const response = await request(app)
      .get("/api/todos")
      .set("Authorization", "Bearer valid-token");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ items: [], totalCount: 0 });
  });

  it("할 일 생성 성공 응답을 반환한다", async () => {
    authUtils.verifyAccessToken.mockReturnValue({
      sub: "user-id",
      email: "user@example.com",
    });
    todoService.createTodo.mockResolvedValue({
      item: {
        id: "todo-id",
        userId: "user-id",
        title: "할 일",
        isCompleted: false,
        createdAt: "2026-06-22T14:30:00.000Z",
        updatedAt: "2026-06-22T14:30:00.000Z",
      },
    });

    const response = await request(app)
      .post("/api/todos")
      .set("Authorization", "Bearer valid-token")
      .send({ title: "할 일" });

    expect(response.status).toBe(201);
    expect(response.body.item.userId).toBe("user-id");
  });

  it("할 일 수정 not found를 반환한다", async () => {
    authUtils.verifyAccessToken.mockReturnValue({
      sub: "user-id",
      email: "user@example.com",
    });
    todoService.updateTodo.mockRejectedValue(
      new AppError(404, "TODO_NOT_FOUND", "해당 할 일을 찾을 수 없습니다."),
    );

    const response = await request(app)
      .patch("/api/todos/30f4d1b4-efb2-4d1f-8d8a-741f12e74500")
      .set("Authorization", "Bearer valid-token")
      .send({ isCompleted: true });

    expect(response.status).toBe(404);
    expect(response.body.code).toBe("TODO_NOT_FOUND");
  });

  it("할 일 삭제 성공 시 204를 반환한다", async () => {
    authUtils.verifyAccessToken.mockReturnValue({
      sub: "user-id",
      email: "user@example.com",
    });
    todoService.deleteTodo.mockResolvedValue();

    const response = await request(app)
      .delete("/api/todos/30f4d1b4-efb2-4d1f-8d8a-741f12e74500")
      .set("Authorization", "Bearer valid-token");

    expect(response.status).toBe(204);
    expect(response.text).toBe("");
  });
});
