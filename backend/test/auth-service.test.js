const { createAuthService } = require("../src/services/auth-service");

describe("auth service", () => {
  let db;
  let authUtils;
  let service;

  beforeEach(() => {
    db = {
      query: vi.fn(),
    };
    authUtils = {
      hashPassword: vi.fn(),
      comparePassword: vi.fn(),
      signAccessToken: vi.fn(),
    };
    service = createAuthService({ db, authUtils });
  });

  it("회원가입 시 이메일을 소문자로 저장하고 토큰을 발급한다", async () => {
    db.query
      .mockResolvedValueOnce({ rowCount: 0, rows: [] })
      .mockResolvedValueOnce({
        rowCount: 1,
        rows: [
          {
            id: "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10",
            email: "user@example.com",
            created_at: new Date("2026-06-22T14:30:00Z"),
            updated_at: new Date("2026-06-22T14:30:00Z"),
          },
        ],
      });
    authUtils.hashPassword.mockResolvedValue("hashed-password");
    authUtils.signAccessToken.mockReturnValue("token");

    const result = await service.signup({
      email: "User@Example.com ",
      password: "Password123!",
    });

    expect(db.query).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining("from public.users"),
      ["user@example.com"],
    );
    expect(db.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("insert into public.users"),
      ["user@example.com", "hashed-password"],
    );
    expect(result).toEqual({
      message: "회원가입이 완료되었습니다.",
      accessToken: "token",
      user: {
        id: "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10",
        email: "user@example.com",
        createdAt: "2026-06-22T14:30:00.000Z",
        updatedAt: "2026-06-22T14:30:00.000Z",
      },
    });
  });

  it("중복 이메일이면 409를 던진다", async () => {
    db.query.mockResolvedValueOnce({ rowCount: 1, rows: [{ id: "exists" }] });

    await expect(
      service.signup({ email: "user@example.com", password: "Password123!" }),
    ).rejects.toMatchObject({
      statusCode: 409,
      code: "EMAIL_ALREADY_EXISTS",
    });
  });

  it("로그인 성공 시 토큰을 발급한다", async () => {
    db.query.mockResolvedValueOnce({
      rowCount: 1,
      rows: [
        {
          id: "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10",
          email: "user@example.com",
          password_hash: "hashed-password",
          created_at: new Date("2026-06-22T14:30:00Z"),
          updated_at: new Date("2026-06-22T14:30:00Z"),
        },
      ],
    });
    authUtils.comparePassword.mockResolvedValue(true);
    authUtils.signAccessToken.mockReturnValue("token");

    const result = await service.login({
      email: "user@example.com",
      password: "Password123!",
    });

    expect(authUtils.comparePassword).toHaveBeenCalledWith(
      "Password123!",
      "hashed-password",
    );
    expect(result.message).toBe("로그인이 완료되었습니다.");
    expect(result.accessToken).toBe("token");
  });

  it("로그인 실패 시 401을 던진다", async () => {
    db.query.mockResolvedValueOnce({
      rowCount: 1,
      rows: [
        {
          id: "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10",
          email: "user@example.com",
          password_hash: "hashed-password",
          created_at: new Date("2026-06-22T14:30:00Z"),
          updated_at: new Date("2026-06-22T14:30:00Z"),
        },
      ],
    });
    authUtils.comparePassword.mockResolvedValue(false);

    await expect(
      service.login({ email: "user@example.com", password: "WrongPass1!" }),
    ).rejects.toMatchObject({
      statusCode: 401,
      code: "INVALID_CREDENTIALS",
    });
  });
});
