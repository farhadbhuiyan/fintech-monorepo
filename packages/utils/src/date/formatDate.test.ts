import { describe, expect, it } from "vitest";
import { formatDate } from "./formatDate";

describe("formatDate", () => {
  it("formats date using default options", () => {
    const result = formatDate("2026-12-16T12:00:00");

    expect(result).toBe("Dec 16, 2026");
  });

  it("supports custom locale", () => {
    const result = formatDate("2026-12-16T12:00:00", {
      locale: "en-GB",
    });

    expect(result).toBe("16 Dec 2026");
  });

  it("throws error for invalid dates", () => {
    expect(() => formatDate("invalid-date")).toThrow(
      "Invalid date provided",
    );
  });
});
