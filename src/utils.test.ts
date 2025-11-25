import { describe, it, expect } from "vitest";
import { formatGreeting } from "./utils";

describe("formatGreeting", () => {
  it("should format a greeting with the given name", () => {
    const result = formatGreeting("World");
    expect(result).toBe("Hello, World!");
  });
});
