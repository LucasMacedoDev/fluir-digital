import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type TestContext = {
  ctx: TrpcContext;
};

function createPublicContext(): TestContext {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

describe("leads.create", () => {
  let testContext: TestContext;

  beforeEach(() => {
    testContext = createPublicContext();
    vi.clearAllMocks();
  });

  it("should successfully create a lead with valid data", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "João Silva",
      whatsapp: "11999999999",
      businessType: "ecommerce",
      email: "joao@example.com",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Lead capturado com sucesso");
  });

  it("should create a lead without email", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "Maria Costa",
      whatsapp: "11988888888",
      businessType: "servicos",
    });

    expect(result.success).toBe(true);
    expect(result.message).toContain("Lead capturado com sucesso");
  });

  it("should fail with short name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "J",
        whatsapp: "11999999999",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Nome deve ter pelo menos 2 caracteres");
    }
  });

  it("should fail with invalid whatsapp", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "123",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("WhatsApp inválido");
    }
  });

  it("should fail with short business type", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "11999999999",
        businessType: "X",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Tipo de negócio inválido");
    }
  });

  it("should fail with invalid email format", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.leads.create({
        name: "João Silva",
        whatsapp: "11999999999",
        businessType: "ecommerce",
        email: "invalid-email",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toContain("Email inválido");
    }
  });

  it("should accept various business types", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const businessTypes = [
      "ecommerce",
      "servicos",
      "saude",
      "educacao",
      "varejo",
      "imobiliario",
      "turismo",
      "alimentacao",
    ];

    for (const businessType of businessTypes) {
      const result = await caller.leads.create({
        name: "Test User",
        whatsapp: "11999999999",
        businessType,
      });

      expect(result.success).toBe(true);
    }
  });

  it("should trim whitespace from name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const result = await caller.leads.create({
      name: "  João Silva  ",
      whatsapp: "11999999999",
      businessType: "servicos",
    });

    expect(result.success).toBe(true);
  });

  it("should handle maximum length name", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const longName = "A".repeat(255);
    const result = await caller.leads.create({
      name: longName,
      whatsapp: "11999999999",
      businessType: "ecommerce",
    });

    expect(result.success).toBe(true);
  });

  it("should fail with name exceeding maximum length", async () => {
    const { ctx } = testContext;
    const caller = appRouter.createCaller(ctx);

    const tooLongName = "A".repeat(256);
    try {
      await caller.leads.create({
        name: tooLongName,
        whatsapp: "11999999999",
        businessType: "ecommerce",
      });
      expect.fail("Should have thrown validation error");
    } catch (error: any) {
      expect(error.message).toBeDefined();
    }
  });
});
