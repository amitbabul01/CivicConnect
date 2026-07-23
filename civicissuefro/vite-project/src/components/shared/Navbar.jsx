import {
  Building2,
  Users,
  Shield,
  Settings,
  LogOut,
} from "lucide-react";

import { Link, useLocation, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../redux/authSlice";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    const result = await dispatch(logoutUser());

    if (logoutUser.fulfilled.match(result)) {
      navigate("/");
    }
  };

  const navItems = [
    {
      name: "Public Feed",
      icon: Building2,
      path: "/",
    },
    {
      name: "Citizen Hub",
      icon: Users,
      path: "/home",
    },
    {
      name: "Officer Desk",
      icon: Shield,
      path: "/admin",
    },
    {
      name: "Command Center",
      icon: Settings,
      path: "/superadmin",
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200">

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center">
            <Building2 size={24} className="text-white" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Civic<span className="text-indigo-600">Issue</span>
            </h1>

            <p className="text-xs tracking-[3px] text-slate-400 uppercase">
              Civic Resolution Platform
            </p>
          </div>

        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center gap-3">

          {navItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all
                ${
                  active
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <Icon size={18} />
                {item.name}
              </Link>
            );
          })}

        </nav>

        {/* Profile */}
        <div className="flex items-center gap-3 border border-slate-200 rounded-2xl px-4 py-2 bg-white shadow-sm">

          <div className="text-right">

            <h3 className="font-semibold text-slate-800 text-sm">
              {user?.firstName || "Guest User"}
            </h3>

            <p className="text-[10px] tracking-[2px] text-slate-400 uppercase">
              {user?.role === "admin"
                ? "Officer"
                : user?.role === "superadmin"
                ? "Command Center"
                : "Registered Citizen"}
            </p>

          </div>

          <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">

            {user?.firstName?.charAt(0)?.toUpperCase() || "G"}

          </div>

          {user && (
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-500 transition"
            >
              <LogOut size={18} />
            </button>
          )}

        </div>

      </div>

    </header>
  );
}

export default Navbar;