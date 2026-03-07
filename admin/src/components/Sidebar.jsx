import { NavLink, useNavigate } from "react-router-dom";
import {
  Home,
  ShoppingCart,
  Inbox,
  User,
  LogOut,
  Menu,
  UserCircle,
} from "lucide-react";
import { useState } from "react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-black border-b border-purple-700/40 p-4">
        <h1 className="bg-gradient-to-r from-purple-400 via-violet-400 to-purple-600 bg-clip-text text-transparent font-bold text-lg">
          Admin Panel
        </h1>

        <Menu
          onClick={() => setOpen(!open)}
          className="text-purple-400 cursor-pointer"
        />
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed md:static top-0 left-0 h-full w-64
        bg-gradient-to-b from-black via-zinc-900 to-black
        border-r border-purple-600/30
        shadow-[0_0_25px_rgba(168,85,247,0.25)]
        backdrop-blur-xl
        z-50 transform ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 transition-transform duration-300`}
      >
        {/* Logo */}
        <h1
          className="text-2xl font-bold p-6 hidden md:block
          bg-gradient-to-r from-purple-400 via-violet-400 to-purple-600
          bg-clip-text text-transparent"
        >
          Admin Panel
        </h1>

        {/* Menu */}
        <nav className="flex flex-col gap-2 px-4">

          <Item to="/" icon={<Home size={18} />} label="Dashboard" />

          <Item
            to="/products"
            icon={<ShoppingCart size={18} />}
            label="Products"
          />

          <Item
            to="/customers"
            icon={<User size={18} />}
            label="Customers"
          />

          <Item
            to="/orders"
            icon={<Inbox size={18} />}
            label="Orders"
          />

          <Item
            to="/profile"
            icon={<UserCircle size={18} />}
            label={<span className="font-medium">Profile</span>}
          />

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 rounded-xl
            border border-purple-600/40 text-purple-400
            hover:bg-gradient-to-r hover:from-purple-600 hover:to-violet-600
            hover:text-white
            transition-all duration-300 mt-4"
          >
            <LogOut size={18} />
            Logout
          </button>

        </nav>
      </aside>
    </>
  );
}

function Item({ to, icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300
        ${
          isActive
            ? "bg-gradient-to-r from-purple-600 to-violet-600 text-white shadow-[0_0_12px_rgba(168,85,247,0.6)]"
            : "text-gray-300 hover:bg-zinc-800 hover:text-purple-400"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}