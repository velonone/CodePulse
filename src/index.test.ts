import { describe, it, expect } from "vitest";
import { main } from "./index.js";

describe("main", () => {
  it("should run without errors", () => {
    expect(() => main()).not.toThrow();
  });
});