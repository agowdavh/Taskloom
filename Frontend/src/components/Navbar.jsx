import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const roleBadge = {
  ADMIN: "bg-priority-highBg text-priority-high",
  MANAGER: "bg-priority-mediumBg text-priority-medium",
  MEMBER: "bg-status-progressBg text-status-progress"
};

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <NavLink to="/" className="font-display text-lg font-bold tracking-tight text-ink">
            Task<span className="text-brand">loom</span>
          </NavLink>
          {user && (
            <nav className="flex items-center gap-6 text-sm font-medium text-ink/60">
              <NavLink
                to="/"
                end
                className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}
              >
                Dashboard
              </NavLink>
              {(user.role === "ADMIN" || user.role === "MANAGER") && (
                <NavLink
                  to="/tasks/new"
                  className={({ isActive }) => (isActive ? "text-ink" : "hover:text-ink")}
                >
                  New task
                </NavLink>
              )}
            </nav>
          )}
        </div>

        {user && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-medium text-ink">{user.name}</span>
              <span className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${roleBadge[user.role] || "bg-status-todoBg text-status-todo"}`}>
                {user.role}
              </span>
            </div>
            <button onClick={handleLogout} className="btn-secondary py-1.5 text-xs">
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
