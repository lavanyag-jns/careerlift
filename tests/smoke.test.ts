import { describe, expect, it } from "vitest";
import { z } from "zod";

describe("scaffold smoke test", () => {
  it("validates starter user email schema with Zod", () => {
    const emailSchema = z.string().trim().toLowerCase().email();
    expect(emailSchema.parse("  Amina@Example.com ")).toBe("amina@example.com");
  });
});
