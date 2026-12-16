import { describe, expect, it } from "vitest";
import { formatCurrency } from "./formatCurrency";

describe("formatCurrency", () => {
  it("formats USD currency correctly", () => {
    const result = formatCurrency(1500);

    expect(result).toBe("$1,500.00");
  });

  it("supports different currencies", () => {
    const result = formatCurrency(1500, {
      locale: "en-GB",
      currency: "GBP",
    });

    expect(result).toContain("1,500.00");
    expect(result).toContain("£");
  });

  it("supports different locales", () => {
    const result = formatCurrency(1500, {
      locale: "de-DE",
      currency: "EUR",
    });

    expect(result).toContain("1.500,00");
  });
});
