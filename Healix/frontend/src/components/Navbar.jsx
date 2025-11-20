import React, { useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { User } from "lucide-react";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const LinkBtn = ({ to, children }) => (
    <button
      onClick={() => navigate(to)}
      className={`rounded-md px-3 py-1.5 text-sm font-semibold transition ${
        pathname === to
          ? "bg-white text-emerald-700"
          : "bg-white/20 text-white hover:bg-white/30"
      }`}
    >
      {children}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-emerald-600 to-green-600 shadow-lg text-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        {/* Healix logo and brand */}
        <button
          onClick={() => navigate("/dashboard")}
          className="group flex items-center gap-2"
          title="Go to Dashboard"
        >
          <img
            src="/healix-logo.png"
            alt="Healix"
            className="h-10 w-10 rounded-full ring-2 ring-white/30 transition group-hover:ring-white/60"
          />
          <span className="text-xl font-bold tracking-tight">Healix</span>
        </button>

        {/* Right side navigation */}
        <div className="flex items-center gap-3">
          <LinkBtn to="/dashboard">Dashboard</LinkBtn>
          <LinkBtn to="/community">Community</LinkBtn>
          <LinkBtn to="/profile">Profile</LinkBtn>

          <select
            defaultValue="EN"
            className="rounded-md bg-white px-2 py-1 text-sm font-medium text-emerald-700 shadow-sm"
          >
            <option>EN</option>
            <option>HI</option>
            <option>MR</option>
          </select>

          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="rounded-md bg-white px-3 py-1.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 shadow"
          >
            Logout
          </button>

          <button
            onClick={() => navigate("/profile")}
            title="Profile"
            className="grid h-9 w-9 place-items-center rounded-full bg-white/20 hover:bg-white/30"
          >
            <User className="h-5 w-5 text-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
