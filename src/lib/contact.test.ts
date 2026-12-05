import { describe, expect, it } from "vitest";
import { contactSchema } from "./contact";

const valid = { name: "Visitor", email: "visitor@example.com", subject: "Hello", message: "A valid contact message." };
describe("Contact validation", () => {
  it("trims valid visitor input", () => {
    expect(contactSchema.parse({ ...valid, name: " Visitor " }).name).toBe("Visitor");
  });
  it.each([
    ["name", "A"], ["name", "A".repeat(101)],
    ["email", "invalid"], ["email", `${"a".repeat(250)}@example.com`],
    ["subject", "A"], ["subject", "A".repeat(151)],
    ["message", "123456789"], ["message", "A".repeat(3001)],
  ])("rejects invalid %s input", (key, value) => {
    expect(contactSchema.safeParse({ ...valid, [key]: value }).success).toBe(false);
  });
});