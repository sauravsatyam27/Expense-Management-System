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
    <nav className="w-full sticky top-0 z-50 bg-white/75 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-100/50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-all duration-300">
              <span className="text-white font-black text-lg">₹</span>
            </div>
            <h1 className="text-slate-800 text-lg font-bold tracking-tight bg-gradient-to-r from-slate-900 to-indigo-950 bg-clip-text group-hover:text-blue-600 transition duration-300">
              Expense Tracker
            </h1>
          </Link>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">

          <Link to="/">
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-800 rounded-xl border border-slate-200/60 transition cursor-pointer hover:scale-105 active:scale-95 duration-200">
              <Home size={16} />
              <span className="text-sm font-semibold">Home</span>
            </button>
          </Link>

          <div className="relative cursor-pointer hover:scale-110 transition duration-300 group">
            <Bell className="text-slate-400 group-hover:text-amber-500 transition" size={20} />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-rose-500 rounded-full"></span>
          </div>

          {/* Dynamic User Name */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200/60 rounded-xl hover:bg-slate-100 transition cursor-pointer">
            <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-bold shadow-sm shadow-indigo-600/20">
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <span className="text-slate-700 text-sm font-semibold hidden sm:inline">
              {user?.name || "User"}
            </span>
          </div>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl 
                       bg-rose-600 hover:bg-rose-500
                       text-white text-sm font-bold
                       shadow-md shadow-rose-600/10 hover:shadow-rose-600/30
                       transition duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            <LogOut size={16} />
            <span>Logout</span>
          </button>

        </div>
      </div>
    </nav>
  );
}
