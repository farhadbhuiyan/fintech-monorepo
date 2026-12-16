// @vitest-environment jsdom

import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Modal } from "./Modal";

describe("Modal", () => {
  it("does not render when closed", () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()} title="Confirm">
        Modal content
      </Modal>,
    );

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("renders when open", () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Confirm">
        Modal content
      </Modal>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Modal content")).toBeInTheDocument();
  });

  it("renders modal title", () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Delete Account">
        Are you sure?
      </Modal>,
    );

    expect(
      screen.getByRole("heading", { name: "Delete Account" }),
    ).toBeInTheDocument();
  });

  it("calls onClose when close button is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm">
        Modal content
      </Modal>,
    );

    await user.click(screen.getByRole("button", { name: "Close modal" }));

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when Escape key is pressed", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm">
        Modal content
      </Modal>,
    );

    await user.keyboard("{Escape}");

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when overlay is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    const { container } = render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm">
        Modal content
      </Modal>,
    );

    await user.click(container.querySelector(".fintech-modal-overlay")!);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not close when modal content is clicked", async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();

    render(
      <Modal isOpen={true} onClose={handleClose} title="Confirm">
        Modal content
      </Modal>,
    );

    await user.click(screen.getByRole("dialog"));

    expect(handleClose).not.toHaveBeenCalled();
  });
});
