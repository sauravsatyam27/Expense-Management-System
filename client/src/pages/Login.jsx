import React, { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

const Login = () => {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ================= LOGIN SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/login", {
        email: form.email,
        password: form.password,
      });

      // 🔥 Save user in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // alert("Login Successful ✅");

      navigate("/dashboard");

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 relative overflow-hidden">
      {/* Background Decorative Glow Circles */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md p-8 rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl shadow-indigo-950/50 relative z-10 hover:border-white/20 transition duration-300">
        
        {/* Logo Icon */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/30">
          <span className="text-white font-black text-3xl">₹</span>
        </div>

        <h2 className="text-3xl font-extrabold text-white text-center tracking-tight mb-2">
          Welcome Back
        </h2>

        <p className="text-slate-400 text-center text-sm mb-8">
          Manage your cash flow with intelligence
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* EMAIL */}
          <div className="space-y-1">
            <label className="text-xs text-gray-400 font-semibold ml-1">Email Address</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 text-white border border-white/10 placeholder-white/30 focus:bg-white/10 focus:ring-2 focus:ring-blue-500 outline-none transition duration-200"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="space-y-1">
            <div className="flex justify-between items-center ml-1">
              <label className="text-xs text-gray-400 font-semibold">Password</label>
            </div>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-3.5 text-gray-400" />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full pl-11 pr-11 py-3 rounded-2xl bg-white/5 text-white border border-white/10 placeholder-white/30 focus:bg-white/10 focus:ring-2 focus:ring-blue-500 outline-none transition duration-200"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3.5 text-gray-400 hover:text-white transition cursor-pointer"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wide transition duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transform hover:-translate-y-0.5 cursor-pointer"
          >
            Sign In
          </button>

          <p className="text-slate-400 text-center text-sm pt-2">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-blue-400 hover:text-blue-300 hover:underline font-semibold transition"
            >
              Create Account
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Login;
