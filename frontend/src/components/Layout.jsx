import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../AuthContext";
import { useTheme } from "../ThemeContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const links = [
    { label: "Dashboard", path: "/" },
    { label: "Incidents", path: "/incidents" },
    { label: "New Incident", path: "/incidents/new" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="flex w-56 flex-col border-r border-slate-200 bg-white p-4">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-slate-900">OpsLog</h1>
          <p className="text-sm text-slate-500">Incident management</p>
        </div>

        <nav>
          <p className="mb-3 px-3 text-sm font-bold uppercase tracking-wider text-slate-500">
            Workspace
          </p>

          <div className="space-y-1">
            {links.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>

        <div className="mt-auto border-t border-slate-200 pt-5">
          <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-slate-500">
            Appearance
          </p>

          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value)}
            className="mb-5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800"
            aria-label="Choose appearance"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>

          <p className="truncate text-sm font-semibold text-slate-800">
            {user.name}
          </p>
          <p className="text-xs text-slate-500">Signed in</p>

          <button
            onClick={handleLogout}
            className="mt-4 text-sm font-medium text-red-600 hover:text-red-700"
          >
            Log out
          </button>
        </div>
      </aside>

      <main className="min-w-0 flex-1 p-6 md:p-8">
        <Outlet />
      </main>
    </div>
  );
}
