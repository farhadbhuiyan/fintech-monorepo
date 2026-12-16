// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Input } from "./Input";

describe("Input", () => {
  it("renders input with label", () => {
    render(<Input label="Email" name="email" />);

    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("uses name as input id when id is not provided", () => {
    render(<Input label="Email" name="email" />);

    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email");
  });

  it("supports custom placeholder", () => {
    render(<Input placeholder="Enter email" />);

    expect(
      screen.getByPlaceholderText("Enter email"),
    ).toBeInTheDocument();
  });

  it("handles user input", async () => {
    const user = userEvent.setup();

    render(<Input label="Email" name="email" />);

    const input = screen.getByLabelText("Email");

    await user.type(input, "test@example.com");

    expect(input).toHaveValue("test@example.com");
  });

  it("displays error message", () => {
    render(
      <Input
        label="Email"
        name="email"
        error="Invalid email address"
      />,
    );

    expect(screen.getByText("Invalid email address")).toBeInTheDocument();

    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("does not mark input invalid without an error", () => {
    render(<Input label="Email" name="email" />);

    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
  });
});
