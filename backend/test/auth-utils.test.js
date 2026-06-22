const { createAuthUtils } = require("../src/utils/auth");

describe("auth utils", () => {
  const authUtils = createAuthUtils("test-secret");

  it("비밀번호를 해시하고 비교한다", async () => {
    const hashedPassword = await authUtils.hashPassword("Password123!");

    expect(hashedPassword).not.toBe("Password123!");
    await expect(
      authUtils.comparePassword("Password123!", hashedPassword),
    ).resolves.toBe(true);
    await expect(authUtils.comparePassword("wrong", hashedPassword)).resolves.toBe(
      false,
    );
  });

  it("JWT를 발급하고 검증한다", () => {
    const token = authUtils.signAccessToken({
      id: "8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10",
      email: "user@example.com",
    });
    const payload = authUtils.verifyAccessToken(token);

    expect(payload.sub).toBe("8f1e7c8c-1a4b-4d4f-97f9-9f4f6f2d7b10");
    expect(payload.email).toBe("user@example.com");
  });
});
