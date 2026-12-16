// @vitest-environment jsdom

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./Button";

describe("Button", () => {
  it("renders button with children", () => {
    render(<Button>Submit</Button>);

    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  it("uses primary variant and medium size by default", () => {
    render(<Button>Submit</Button>);

    const button = screen.getByRole("button", { name: "Submit" });

    expect(button).toHaveClass("fintech-button--primary");
    expect(button).toHaveClass("fintech-button--md");
  });

  it("supports different variants and sizes", () => {
    render(
      <Button variant="danger" size="lg">
        Delete
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Delete" });

    expect(button).toHaveClass("fintech-button--danger");
    expect(button).toHaveClass("fintech-button--lg");
  });

  it("handles click events", async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Click Me</Button>);

    await user.click(screen.getByRole("button", { name: "Click Me" }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("supports custom class names", () => {
    render(<Button className="custom-class">Submit</Button>);

    expect(screen.getByRole("button")).toHaveClass("custom-class");
  });
});
