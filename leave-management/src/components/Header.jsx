
import { Bell, Menu, Search } from "lucide-react";

export default function Header({ setOpen }) {
  return (
    <header className="top-header">
      <button
        className="mobile-menu"
        onClick={() => setOpen(true)}
      >
        <Menu size={23} />
      </button>

      <div className="header-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search anything..."
        />
        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="header-right">
        <button className="notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="profile">
          <div className="avatar">VM</div>
          <div className="profile-info">
            <strong>Vikas Mishra</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}
