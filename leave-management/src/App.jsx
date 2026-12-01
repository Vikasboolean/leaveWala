
import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import LeaveApplication from "./pages/LeaveApplication";
import { submitLeaveRequest } from "./assets/services/leaveApi";

export default function App() {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);
  const [applicationId, setApplicationId] = useState("");

  const handleSubmit = async (data) => {
    const response = await submitLeaveRequest(data);

    setApplicationId(response.applicationId);
    setActive("Success");
  };

  return (
    <div className="app-layout">
      <Sidebar
        active={active}
        setActive={setActive}
        open={open}
        setOpen={setOpen}
      />

      <main className="main-content">
        <Header setOpen={setOpen} />

        {active === "Dashboard" && (
          <Dashboard
            onNewApplication={() => setActive("Apply for Leave")}
          />
        )}

        {active === "Apply for Leave" && (
          <LeaveApplication
            onBack={() => setActive("Dashboard")}
            onSubmit={handleSubmit}
          />
        )}

        {active === "Success" && (
          <div className="success-page">
            <div className="success-icon">✓</div>
            <h2>Request Submitted Successfully!</h2>
            <p>Your application has been saved in LeaveFlow.</p>

            <strong>Application ID: {applicationId}</strong>

            <button
              className="primary-btn"
              onClick={() => setActive("Dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
