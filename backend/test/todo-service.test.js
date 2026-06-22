const { createTodoService } = require("../src/services/todo-service");

describe("todo service", () => {
  let db;
  let service;
  const userId = "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10";

  beforeEach(() => {
    db = {
      query: vi.fn(),
    };
    service = createTodoService({ db });
  });

  it("목록을 최신순으로 반환한다", async () => {
    db.query.mockResolvedValueOnce({
      rowCount: 1,
      rows: [
        {
          id: "30f4d1b4-efb2-4d1f-8d8a-741f12e74500",
          user_id: userId,
          title: "할 일",
          is_completed: false,
          created_at: new Date("2026-06-22T14:40:00Z"),
          updated_at: new Date("2026-06-22T14:40:00Z"),
        },
      ],
    });

    const result = await service.listTodos(userId);

    expect(db.query).toHaveBeenCalledWith(
      expect.stringContaining("order by created_at desc"),
      [userId],
    );
    expect(result.totalCount).toBe(1);
    expect(result.items[0].userId).toBe(userId);
  });

  it("할 일을 생성한다", async () => {
    db.query.mockResolvedValueOnce({
      rowCount: 1,
      rows: [
        {
          id: "30f4d1b4-efb2-4d1f-8d8a-741f12e74500",
          user_id: userId,
          title: "정리된 제목",
          is_completed: false,
          created_at: new Date("2026-06-22T14:40:00Z"),
          updated_at: new Date("2026-06-22T14:40:00Z"),
        },
      ],
    });

    const result = await service.createTodo(userId, { title: "  정리된 제목  " });

    expect(db.query).toHaveBeenCalledWith(
      expect.stringContaining("insert into public.todos"),
      [userId, "정리된 제목"],
    );
    expect(result.item.title).toBe("정리된 제목");
  });

  it("할 일을 수정한다", async () => {
    db.query.mockResolvedValueOnce({
      rowCount: 1,
      rows: [
        {
          id: "30f4d1b4-efb2-4d1f-8d8a-741f12e74500",
          user_id: userId,
          title: "할 일",
          is_completed: true,
          created_at: new Date("2026-06-22T14:40:00Z"),
          updated_at: new Date("2026-06-22T14:45:00Z"),
        },
      ],
    });

    const result = await service.updateTodo(
      userId,
      "30f4d1b4-efb2-4d1f-8d8a-741f12e74500",
      { isCompleted: true },
    );

    expect(result.item.isCompleted).toBe(true);
  });

  it("없는 할 일 수정은 404를 던진다", async () => {
    db.query.mockResolvedValueOnce({ rowCount: 0, rows: [] });

    await expect(
      service.updateTodo(userId, "30f4d1b4-efb2-4d1f-8d8a-741f12e74500", {
        isCompleted: true,
      }),
    ).rejects.toMatchObject({
      statusCode: 404,
      code: "TODO_NOT_FOUND",
    });
  });

  it("없는 할 일 삭제는 404를 던진다", async () => {
    db.query.mockResolvedValueOnce({ rowCount: 0, rows: [] });

    await expect(
      service.deleteTodo(userId, "30f4d1b4-efb2-4d1f-8d8a-741f12e74500"),
    ).rejects.toMatchObject({
      statusCode: 404,
      code: "TODO_NOT_FOUND",
    });
  });
});
