import { useState } from "react";
import LeaveForm from "./components/LeaveForm";
import LeaveHistory from "./components/LeaveHistory";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="container mt-4">

      <h1 className="text-center">
        HR Employee Leave Management Tool
      </h1>

      <LeaveForm setRefresh={setRefresh} />

      <hr />

      <LeaveHistory refresh={refresh} />

      <hr />

      <AdminPanel setRefresh={setRefresh} />

    </div>
  );
}

export default App;