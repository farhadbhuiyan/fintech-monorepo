// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "./Card";

describe("Card", () => {
  it("renders card title", () => {
    render(
      <Card title="Account Details">
        <p>Account information</p>
      </Card>,
    );

    expect(screen.getByText("Account Details")).toBeInTheDocument();
  });

  it("renders children", () => {
    render(
      <Card title="Account Details">
        <p>Account information</p>
      </Card>,
    );

    expect(screen.getByText("Account information")).toBeInTheDocument();
  });

  it("renders without a title", () => {
    render(
      <Card>
        <p>Card content</p>
      </Card>,
    );

    expect(screen.getByText("Card content")).toBeInTheDocument();

    expect(
      document.querySelector(".fintech-card-title"),
    ).not.toBeInTheDocument();
  });

  it("supports custom class names", () => {
    render(
      <Card className="custom-card">
        <p>Content</p>
      </Card>,
    );

    expect(document.querySelector(".fintech-card")).toHaveClass(
      "custom-card",
    );
  });
});
