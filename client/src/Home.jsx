import React, { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/30 text-slate-800 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-slate-200/80 bg-white/70 backdrop-blur-md sticky top-0 z-50 shadow-sm shadow-slate-100/50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <span className="text-white font-black text-lg">₹</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">
            Expense Tracker
          </h1>
        </div>

        <div className="hidden md:flex gap-8 text-sm items-center">
          <Link
            to="/dashboard"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wide transition duration-300 shadow-lg shadow-blue-500/20 hover:scale-[1.03] active:scale-95 cursor-pointer"
          >
            Launch Dashboard
          </Link>
        </div>

        <button
          className="md:hidden text-2xl text-slate-800 hover:text-blue-600 transition"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden flex flex-col items-center gap-6 py-6 bg-white/95 border-b border-slate-200 shadow-lg text-slate-700 backdrop-blur-lg">
          <Link to="/login" className="hover:text-blue-600 font-semibold" onClick={() => setOpen(false)}>Login</Link>
          <Link to="/signup" className="hover:text-blue-600 font-semibold" onClick={() => setOpen(false)}>Signup</Link>
          <Link to="/dashboard" className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold" onClick={() => setOpen(false)}>Dashboard</Link>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6">
          <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 border border-blue-200 text-xs font-bold uppercase tracking-wider animate-pulse">
            Smart Financial Planner
          </span>
          <h2 className="text-4xl md:text-6xl font-black leading-tight tracking-tight text-slate-900">
            Take Control of Your <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 bg-clip-text text-transparent">Money Flow</span>
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-xl leading-relaxed font-medium">
            Track transactions, organize expense and income categories, manage budget alerts, and analyze spending habits with interactive charts.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              to="/dashboard"
              className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold tracking-wide transition duration-300 shadow-lg shadow-blue-500/30 hover:scale-[1.02] active:scale-98 transform cursor-pointer"
            >
              Get Started Free
            </Link>
            <Link
              to="/dashboard"
              className="px-8 py-4 rounded-2xl bg-white hover:bg-slate-50 text-slate-700 font-bold border border-slate-200 shadow-sm transition duration-300 hover:scale-[1.02] active:scale-98 transform cursor-pointer"
            >
              Enter Dashboard
            </Link>
          </div>
        </div>

        {/* ILLUSTRATION MOCKUP */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-full max-w-lg p-6 rounded-3xl bg-white/95 border border-slate-200/80 shadow-2xl shadow-slate-200/50 relative">
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-indigo-500/10 rounded-full blur-xl animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>

            {/* Mock Header */}
            <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500"></span>
                <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              <span className="text-xs text-slate-400 font-semibold">mockup_dashboard_v1.png</span>
            </div>

            {/* Mock Summary Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">Income</p>
                <p className="text-xl font-extrabold text-emerald-600 mt-1">₹84,500</p>
              </div>
              <div className="p-4 rounded-2xl bg-rose-50 border border-rose-100">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-extrabold">Expense</p>
                <p className="text-xl font-extrabold text-rose-600 mt-1">₹29,320</p>
              </div>
            </div>

            {/* Mock Chart Area */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100/80 flex items-center justify-between mb-4">
              <div className="space-y-2">
                <div className="w-24 h-3 bg-slate-200 rounded-full"></div>
                <div className="w-16 h-2.5 bg-slate-150 rounded-full"></div>
              </div>
              <div className="w-12 h-12 rounded-full border-4 border-t-blue-500 border-r-indigo-500 border-b-rose-500 border-l-gray-200 animate-spin" style={{ animationDuration: '4s' }}></div>
            </div>

            {/* Mock Transactions */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-50 border border-slate-100/50">
                <span className="font-semibold text-slate-700">💼 Salary (Income)</span>
                <span className="text-emerald-600 font-bold">+ ₹65,000</span>
              </div>
              <div className="flex justify-between items-center text-xs p-3 rounded-xl bg-slate-50 border border-slate-100/50">
                <span className="font-semibold text-slate-700">🍔 Food & Groceries</span>
                <span className="text-rose-600 font-bold">- ₹3,850</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="max-w-5xl mx-auto mt-16 px-6 pb-24">
        <h3 className="text-center text-2xl font-bold tracking-tight text-slate-800 mb-12">
          Designed for Simple & Seamless Money Management
        </h3>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Category segregation",
              desc: "Separate lists for income resources and expense categories prevents input errors.",
              icon: "📁",
            },
            {
              title: "Monthly Budget limit",
              desc: "Configure monthly budgets and keep tabs on warning ranges in real time.",
              icon: "🎯",
            },
            {
              title: "Analytics Breakdown",
              desc: "Evaluate your cash flow using beautiful visual SVG dashboard breakdowns.",
              icon: "📊",
            },
          ].map((feat, i) => (
            <div
              key={i}
              className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-lg shadow-slate-100/50 hover:border-blue-200 hover:scale-105 hover:shadow-xl transition duration-300 flex flex-col justify-between"
            >
              <div className="text-3xl mb-4">{feat.icon}</div>
              <div>
                <h4 className="text-lg font-bold text-slate-800">{feat.title}</h4>
                <p className="text-slate-500 mt-2 text-sm leading-relaxed font-semibold">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
