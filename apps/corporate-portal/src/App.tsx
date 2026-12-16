import { Button, Card, Input } from "@fintech/ui";
import { HomeIcon, UserIcon } from "@fintech/icons";
import { formatCurrency, formatDate } from "@fintech/utils";

import "@fintech/ui/styles.css";

function App() {
  return (
    <main style={{ padding: "32px" }}>
      <h1>Corporate Portal</h1>

      <Card title="Corporate Banking">
        <HomeIcon size={32} color="#2563eb" />

        <p>Manage your corporate banking operations.</p>

        <p>Available Balance: {formatCurrency(250000)}</p>

        <p>Last Updated: {formatDate(new Date())}</p>

        <Input label="Company Name" placeholder="Enter company name" />

        <br />

        <Button>
          <UserIcon size={16} />
          View Account
        </Button>
      </Card>
    </main>
  );
}

export default App;
