import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-5">

        {/* Logo */}
        <h1 className="text-xl font-bold tracking-wide">
          💰 ExpenseTracker
        </h1>

        {/* Desktop menu */}
        <div className="hidden md:flex gap-8 text-sm items-center">
        {/*  <Link to="/" className="hover:text-blue-400">Home</Link>
           <Link to="/login" className="hover:text-blue-400">Login</Link>
          <Link to="/signup" className="hover:text-blue-400">Signup</Link> */}

          <Link
            to="/dashboard"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
          >
            Dashboard
          </Link>
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>


      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-6 py-6 bg-black/40 backdrop-blur">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/signup" onClick={() => setOpen(false)}>Signup</Link>
        </div>
      )}


      {/* ================= HERO SECTION ================= */}
      <section className="flex flex-col items-center text-center px-6 mt-20">

        <h2 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight">
          Manage Your Expenses <br />
          <span className="text-blue-400">Smartly & Easily</span>
        </h2>

        <p className="text-gray-300 mt-6 max-w-xl">
          Track income, control spending, and visualize your money flow with a
          clean and powerful expense management dashboard.
        </p>

        {/* Buttons */}
        <div className="flex gap-4 mt-10">

          <Link
            to="/signup"
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
          >
            Get Started
          </Link>

          <Link
            to="/login"
            className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
          >
            Login
          </Link>

        </div>
      </section>


      {/* ================= FEATURES ================= */}
      <section className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-24 px-6 pb-16">

        {[
          "Track Income & Expenses",
          "Real-time Balance Summary",
          "Simple & Clean Dashboard",
        ].map((text, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg hover:scale-105 transition"
          >
            <h3 className="text-lg font-semibold">{text}</h3>
            <p className="text-gray-400 mt-2 text-sm">
              Easy and modern tools to manage your daily finances.
            </p>
          </div>
        ))}
      </section>

    </div>
  );
};

export default Home;
