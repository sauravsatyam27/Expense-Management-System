import { Bell, Home, ChevronDown, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";

export default function Navbar() {

  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  // 🔥 Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = async () => {
    try {
      await API.post("/auth/logout");
    } catch (err) {
      console.log(err);
    }

    localStorage.removeItem("user"); // 🔥 Clear user
    navigate("/login");
  };

  return (
    <nav className="w-full bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 shadow-lg backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <Link to="/">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-pink-500 flex items-center justify-center shadow-md hover:scale-110 transition duration-300">
              <span className="text-white font-bold text-lg">₹</span>
            </div>
          </Link>

          <h1 className="text-white text-xl font-semibold tracking-wide">
            Expense Management System
          </h1>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">

          <Link to="/">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition">
              <Home size={18} />
              Home
            </button>
          </Link>

          <div className="relative cursor-pointer">
            <Bell className="text-white hover:text-yellow-400 transition" size={22} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
          </div>

          {/* 🔥 Dynamic User Name */}
          <div className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer transition">
            <span className="text-white font-medium">
              {user?.name || "User"}
            </span>
            <ChevronDown size={18} className="text-white" />
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg 
                       bg-red-500/90 hover:bg-red-600 
                       text-white font-medium
                       shadow-md hover:shadow-red-500/40
                       transition duration-300 hover:scale-105"
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}
