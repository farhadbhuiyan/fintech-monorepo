import { describe, expect, it } from "vitest";
import { formatNumber } from "./formatNumber";

describe("formatNumber", () => {
  it("formats numbers correctly", () => {
    expect(formatNumber(1250000)).toBe("1,250,000");
  });

  it("supports decimal numbers", () => {
    expect(formatNumber(1250.567)).toBe("1,250.57");
  });

  it("supports custom locales", () => {
    const result = formatNumber(1250000, {
      locale: "de-DE",
    });

    expect(result).toBe("1.250.000");
  });
});
