// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Table } from "./Table";

interface Transaction {
  id: number;
  customer: string;
  amount: number;
}

const transactions: Transaction[] = [
  { id: 1, customer: "John", amount: 1500 },
  { id: 2, customer: "Sarah", amount: 2500 },
];

describe("Table", () => {
  it("renders table headers", () => {
    render(
      <Table
        columns={[
          { key: "customer", header: "Customer" },
          { key: "amount", header: "Amount" },
        ]}
        data={transactions}
      />,
    );

    expect(screen.getByText("Customer")).toBeInTheDocument();
    expect(screen.getByText("Amount")).toBeInTheDocument();
  });

  it("renders table data", () => {
    render(
      <Table
        columns={[
          { key: "customer", header: "Customer" },
          { key: "amount", header: "Amount" },
        ]}
        data={transactions}
      />,
    );

    expect(screen.getByText("John")).toBeInTheDocument();
    expect(screen.getByText("Sarah")).toBeInTheDocument();
    expect(screen.getByText("1500")).toBeInTheDocument();
    expect(screen.getByText("2500")).toBeInTheDocument();
  });

  it("supports custom column rendering", () => {
    render(
      <Table
        columns={[
          {
            key: "amount",
            header: "Amount",
            render: (value) => `$${Number(value).toFixed(2)}`,
          },
        ]}
        data={transactions}
      />,
    );

    expect(screen.getByText("$1500.00")).toBeInTheDocument();
    expect(screen.getByText("$2500.00")).toBeInTheDocument();
  });

  it("renders an empty table when no data is provided", () => {
    render(
      <Table
        columns={[{ key: "customer", header: "Customer" }]}
        data={[]}
      />,
    );

    expect(screen.getByText("Customer")).toBeInTheDocument();

    expect(screen.queryByText("John")).not.toBeInTheDocument();
  });
});
