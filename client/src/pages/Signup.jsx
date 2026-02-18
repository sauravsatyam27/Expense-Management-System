import React, { useState } from "react";
import { Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/api";

const Signup = () => {
  
   const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form,setForm] = useState({
    name:"",
    email: "",
    password: "",
  })

  const handleChange = (e)=>{
    setForm({...form, [e.target.name]: e.target.value})
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await API.post("/auth/signup", form);

    alert("Signup Successful ✅");

    navigate("/login");
  } catch (error) {
    alert(error.response?.data?.message || "Signup failed");
  }
};


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 px-4">

      {/* Card */}
      <div className="w-full max-w-md p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/10 shadow-2xl">

        {/* Title */}
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Create Account
        </h2>

        <p className="text-gray-300 text-center mb-8">
          Join your Expense Manager
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div className="relative">
            <User className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full pl-10 p-3 rounded-xl bg-slate-800 text-white border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-3 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full pl-10 p-3 rounded-xl bg-slate-800 text-white border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-3 top-3.5 text-gray-400" size={18} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full pl-10 pr-10 p-3 rounded-xl bg-slate-800 text-white border border-white/10 focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3.5 text-gray-400"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full p-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-lg"
          >
            Sign Up
          </button>

          {/* Login link */}
          <p className="text-gray-300 text-center text-sm">
         <Link to="/login">   Already have an account?{" "}
            <span className="text-blue-400 hover:underline cursor-pointer">
              Login
            </span>
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
};

export default Signup;
