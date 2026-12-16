import { Button, Card } from "@fintech/ui";
import { UserIcon } from "@fintech/icons";
import { formatCurrency } from "@fintech/utils";

import "@fintech/ui/styles.css";

function App() {
  return (
    <main style={{ padding: "32px" }}>
      <h1>Customer Portal</h1>

      <Card title="My Account">
        <UserIcon size={32} color="#2563eb" />

        <p>Welcome to your banking dashboard.</p>

        <h2>Account Balance</h2>

        <p>{formatCurrency(12500)}</p>

        <Button>View Transactions</Button>
      </Card>
    </main>
  );
}

export default App;
