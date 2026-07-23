import { Link, useNavigate } from "react-router";

import { useDispatch, useSelector } from "react-redux";

import { logoutUser } from "../redux/authSlice";

import {
  LayoutDashboard,
  ShieldCheck,
  Users,
  LogOut,
  Menu,
  X,
  Building2
} from "lucide-react";

import { useState } from "react";

//import { logoutUser } from "../authSlice";

function Navbar() {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {

    const result = await dispatch(logoutUser());

    if (logoutUser.fulfilled.match(result)) {
      navigate("/");
    }

  };

  return (

    <div className="w-full bg-base-100 border-b border-gray-200 sticky top-0 z-50">

      <div className="max-w-[1700px] mx-auto px-6">

        <div className="flex justify-between items-center h-24">

          {/* LEFT */}
          <div className="flex items-center gap-4">

            {/* LOGO */}
            <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-lg">

              <ShieldCheck className="text-white w-8 h-8" />

            </div>

            {/* TEXT */}
            <div>

              <Link
                to="/"
                className="text-4xl font-extrabold"
              >

                Civic<span className="text-primary">Portal</span>

              </Link>

              <p className="uppercase tracking-[4px] text-gray-400 text-sm font-semibold">

                GOV RESOLUTION SVC

              </p>

            </div>

          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-10">

            {/* PUBLIC FEED */}
            <Link
              to="/"
              className="flex items-center gap-3 bg-primary/10 px-8 py-4 rounded-2xl text-primary font-semibold text-xl"
            >

              <LayoutDashboard className="w-6 h-6" />

              Public Feed

            </Link>

            {/* USER */}
            {isAuthenticated && user?.role === "user" && (

              <Link
                to="/home"
                className="flex items-center gap-3 text-gray-500 hover:text-primary transition text-xl font-medium"
              >

                <Users className="w-6 h-6" />

                Citizen Hub

              </Link>

            )}

            {/* ADMIN */}
            {isAuthenticated && user?.role === "admin" && (

              <Link
                to="/admin"
                className="flex items-center gap-3 text-gray-500 hover:text-primary transition text-xl font-medium"
              >

                <ShieldCheck className="w-6 h-6" />

                Officer Desk

              </Link>

            )}

            {/* SUPERADMIN */}
            {isAuthenticated && user?.role === "superadmin" && (

              <Link
                to="/superadmin"
                className="flex items-center gap-3 text-gray-500 hover:text-primary transition text-xl font-medium"
              >

                <Building2 className="w-6 h-6" />

                Command Center

              </Link>

            )}

          </div>

          {/* RIGHT SIDE */}
          <div className="hidden lg:flex items-center gap-5">

            {!isAuthenticated ? (

              <div className="flex gap-4">

                <Link
                  to="/login"
                  className="btn btn-outline btn-primary rounded-2xl px-8"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="btn btn-primary rounded-2xl px-8"
                >
                  Signup
                </Link>

              </div>

            ) : (

              <div className="flex items-center gap-5 border border-gray-200 rounded-3xl px-6 py-3">

                {/* USER INFO */}
                <div>

                  <h2 className="font-bold text-xl">

                    {user?.firstName} {user?.lastName}

                  </h2>

                  <p className="uppercase tracking-[3px] text-gray-400 text-sm font-semibold">

                    {user?.role}

                  </p>

                </div>

                {/* USER LOGO */}
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">

                  {user?.firstName?.charAt(0)}

                </div>

                {/* LOGOUT */}
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-red-500 transition"
                >

                  <LogOut className="w-7 h-7" />

                </button>

              </div>

            )}

          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden"
          >

            {open ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
            )}

          </button>

        </div>

        {/* MOBILE MENU */}
        {open && (

          <div className="lg:hidden flex flex-col gap-6 py-6 border-t border-gray-200">

            <Link
              to="/"
              className="font-semibold text-lg"
            >
              Public Feed
            </Link>

            {isAuthenticated && user?.role === "user" && (

              <Link
                to="/home"
                className="font-semibold text-lg"
              >
                Citizen Hub
              </Link>

            )}

            {isAuthenticated && user?.role === "admin" && (

              <Link
                to="/admin"
                className="font-semibold text-lg"
              >
                Officer Desk
              </Link>

            )}

            {isAuthenticated && user?.role === "superadmin" && (

              <Link
                to="/superadmin"
                className="font-semibold text-lg"
              >
                Command Center
              </Link>

            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default Navbar;