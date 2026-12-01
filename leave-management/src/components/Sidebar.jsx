
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Users,
  Settings,
  HelpCircle,
  LogOut,
  X
} from "lucide-react";

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Apply for Leave", icon: CalendarDays },
  { name: "My Requests", icon: ClipboardList },
  { name: "Employees", icon: Users },
];

export default function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <CalendarDays size={23} />
          </div>
          <span>Leave<span className="brand-accent">Flow</span></span>
          <button
            className="mobile-close"
            onClick={() => setOpen(false)}
          >
            <X size={21} />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="nav-menu">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setOpen(false);
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-label admin-label">MANAGEMENT</div>

        <nav className="nav-menu">
          <button
            className={`nav-item ${
              active === "Admin Dashboard" ? "active" : ""
            }`}
            onClick={() => {
              setActive("Admin Dashboard");
              setOpen(false);
            }}
          >
            <Users size={19} />
            <span>Admin Dashboard</span>
          </button>

          <button className="nav-item">
            <Settings size={19} />
            <span>Settings</span>
          </button>
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">
              <HelpCircle size={20} />
            </div>
            <strong>Need help?</strong>
            <p>Contact your administrator for support.</p>
            <button>Get Support</button>
          </div>

          <button className="logout-btn">
            <LogOut size={18} />
            Log out
          </button>

          <div className="sidebar-footer">
            LeaveFlow v1.0.0
          </div>
        </div>
      </aside>
    </>
  );
}
