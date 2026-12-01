
import { useEffect, useState, useCallback } from "react";
import {
  CalendarDays,
  Clock3,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Search,
  Users
} from "lucide-react";

import StatCard from "../components/StatCard";
import { getDashboardData } from "../assets/services/leaveApi";

export default function Dashboard({ onNewApplication }) {
  const [data, setData] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  });

  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getDashboardData();

      setData(response.stats);
      setApplications(response.applications || []);
    } catch (err) {
      setError(err.message || "Unable to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();

    const interval = setInterval(loadDashboard, 30000);

    return () => clearInterval(interval);
  }, [loadDashboard]);

  const filteredApplications = applications.filter(app => {
    const query = search.toLowerCase();

    const matchesSearch =
      (app.studentId || "").toLowerCase().includes(query) ||
      (app.applicationId || "").toLowerCase().includes(query);

    const matchesFilter =
      filter === "All" ||
      (app.status || "Pending").toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="dashboard">

      <div className="welcome-section">
        <div>
          <div className="date-label">
            <CalendarDays size={15} />
            LEAVE MANAGEMENT OVERVIEW
          </div>

          <h1>Welcome to LeaveFlow 👋</h1>

          <p>
            Your dashboard is showing actual Google Sheets data.
          </p>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button
            className="secondary-btn"
            onClick={loadDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} />
            {loading ? "Refreshing..." : "Refresh"}
          </button>

          <button
            className="primary-btn"
            onClick={onNewApplication}
          >
            + New Application
          </button>
        </div>
      </div>

      {error && (
        <div className="form-error">
          {error}
          <button onClick={loadDashboard}> Retry</button>
        </div>
      )}

      <div className="stats-grid">

        <StatCard
          title="Total Requests"
          value={loading ? "..." : data.total}
          change="Live"
          description="Google Sheets"
          icon={CalendarDays}
          color="blue"
        />

        <StatCard
          title="Pending Requests"
          value={loading ? "..." : data.pending}
          change="Live"
          description="Awaiting approval"
          icon={Clock3}
          color="yellow"
        />

        <StatCard
          title="Approved Requests"
          value={loading ? "..." : data.approved}
          change="Live"
          description="Successfully approved"
          icon={CheckCircle2}
          color="green"
        />

        <StatCard
          title="Rejected Requests"
          value={loading ? "..." : data.rejected}
          change="Live"
          description="Rejected applications"
          icon={XCircle}
          color="red"
        />

      </div>

      <section className="panel applications-panel">

        <div className="panel-heading table-heading">
          <div>
            <h3>All Leave Applications</h3>
            <p>Actual records received from Google Sheets</p>
          </div>

          <Users size={21} color="#5046e5" />
        </div>

        <div className="table-toolbar">
          <div className="header-search">
            <Search size={17} />
            <input
              placeholder="Search Student ID or Application ID..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-control">
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>APPLICATION ID</th>
                <th>STUDENT ID</th>
                <th>LEAVE TYPE</th>
                <th>FROM DATE</th>
                <th>TO DATE</th>
                <th>STATUS</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    Loading real applications...
                  </td>
                </tr>
              ) : filteredApplications.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-state">
                    No applications found.
                  </td>
                </tr>
              ) : (
                filteredApplications.map((app, index) => (
                  <tr key={app.applicationId || index}>
                    <td>
                      <strong>{app.applicationId}</strong>
                    </td>

                    <td>{app.studentId}</td>
                    <td>{app.leaveType}</td>
                    <td>{app.fromDate}</td>
                    <td>{app.toDate}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          (app.status || "Pending").toLowerCase()
                        }`}
                      >
                        <span className="status-dot"></span>
                        {app.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="table-footer">
          Showing {filteredApplications.length} of {data.total} applications

          <span>
            Auto-refreshes every 30 seconds
          </span>
        </div>

      </section>
    </div>
  );
}
