import { Button, Card, Table } from "@fintech/ui";
import { HomeIcon } from "@fintech/icons";
import { formatCurrency } from "@fintech/utils";

interface Transaction {
  id: number;
  customer: string;
  amount: number;
}

const transactions: Transaction[] = [
  { id: 1, customer: "John", amount: 1500 },
  { id: 2, customer: "Sarah", amount: 2500 },
];

function App() {
  return (
    <main style={{ padding: "32px" }}>
      <h1>Branch Portal</h1>

      <Card title="Branch Operations">
        <HomeIcon size={32} color="#2563eb" />

        <p>Manage branch transactions.</p>

        <Table
          columns={[
            { key: "customer", header: "Customer" },
            {
              key: "amount",
              header: "Amount",
              render: (value) => formatCurrency(Number(value)),
            },
          ]}
          data={transactions}
        />

        <br />

        <Button>View All Transactions</Button>
      </Card>
    </main>
  );
}

export default App;
