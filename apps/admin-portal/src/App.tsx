import { Button, Card } from "@fintech/ui";
import { SettingsIcon } from "@fintech/icons";
import { formatNumber } from "@fintech/utils";

import "@fintech/ui/styles.css";

function App() {
  return (
    <main style={{ padding: "32px" }}>
      <h1>Admin Portal</h1>

      <Card title="Platform Overview">
        <SettingsIcon size={32} color="#2563eb" />

        <p>Manage platform operations.</p>

        <h2>Total Users</h2>

        <p>{formatNumber(125000)}</p>

        <Button variant="secondary">Manage Users</Button>
      </Card>
    </main>
  );
}

export default App;
