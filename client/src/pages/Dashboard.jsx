import React, { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import SummarySection from "../components/SummarySection";
import TransactionList from "../components/TransactionList";
import API from "../api/api";
import { Search, SlidersHorizontal, Trash2, Edit3, CircleDollarSign, Calendar, Sparkles, Filter, Percent, Landmark } from "lucide-react";

// Category color configurations
const categoryColors = {
  Salary: "#10B981",      // Emerald 500
  Freelance: "#34D399",   // Emerald 400
  Investment: "#059669",  // Emerald 600
  Gifts: "#6EE7B7",       // Emerald 300
  Food: "#EF4444",        // Red 500
  Rent: "#F59E0B",        // Amber 500
  Shopping: "#EC4899",    // Pink 500
  Travel: "#3B82F6",      // Blue 500
  Utilities: "#8B5CF6",   // Violet 500
  Entertainment: "#F43F5E",// Rose 500
  Other: "#6B7280",       // Gray 500
};

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const formRef = useRef(null);

  // Filter States
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Budget States
  const [budget, setBudget] = useState(() => {
    const saved = localStorage.getItem("monthly_budget");
    return saved ? Number(saved) : 30000;
  });
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [tempBudget, setTempBudget] = useState(budget);

  // ---------------- FETCH TRANSACTIONS ----------------
  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data.transactions);
    } catch (err) {
      console.error("Fetch transactions error:", err);
    }
  };

  // ---------------- DELETE TRANSACTION ----------------
  const deleteTransaction = async (id) => {
    if (confirm("Are you sure you want to delete this transaction?")) {
      try {
        await API.delete(`/transactions/${id}`);
        fetchTransactions();
        if (editingTransaction?._id === id) {
          setEditingTransaction(null);
        }
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  // ---------------- SAVE BUDGET ----------------
  const handleSaveBudget = () => {
    localStorage.setItem("monthly_budget", tempBudget.toString());
    setBudget(tempBudget);
    setIsEditingBudget(false);
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // Set up edit mode and scroll to form
  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Filter and Sort Processing
  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.category.toLowerCase().includes(search.toLowerCase()) ||
      t.type.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" ? true : t.type === filterType;
    const matchesCategory =
      filterCategory === "all" ? true : t.category === filterCategory;

    let matchesDate = true;
    if (startDate) {
      matchesDate = matchesDate && new Date(t.date) >= new Date(startDate);
    }
    if (endDate) {
      const adjustedEndDate = new Date(endDate);
      adjustedEndDate.setHours(23, 59, 59, 999);
      matchesDate = matchesDate && new Date(t.date) <= adjustedEndDate;
    }

    return matchesSearch && matchesType && matchesCategory && matchesDate;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => {
    if (sortBy === "newest") return new Date(b.date) - new Date(a.date);
    if (sortBy === "oldest") return new Date(a.date) - new Date(b.date);
    if (sortBy === "amount-high") return b.amount - a.amount;
    if (sortBy === "amount-low") return a.amount - b.amount;
    return 0;
  });

  // Calculate metrics
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const netBalance = totalIncome - totalExpense;

  // Chart aggregation (Expenses breakdown by category)
  const expenseTransactions = transactions.filter((t) => t.type === "expense");
  const expenseByCategory = expenseTransactions.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    return acc;
  }, {});

  const chartData = Object.keys(expenseByCategory).map((cat) => ({
    label: cat,
    value: expenseByCategory[cat],
    color: categoryColors[cat] || "#6B7280",
  }));

  const totalExpensesChart = chartData.reduce((acc, curr) => acc + curr.value, 0);

  // SVG circular segments calculation
  const radius = 36;
  const circumference = 2 * Math.PI * radius; // ~226.19
  let accumulatedAngle = -90;

  const chartSlices = chartData.map((slice) => {
    const percentage = slice.value / totalExpensesChart;
    const strokeDashoffset = circumference - percentage * circumference;
    const rotation = accumulatedAngle;
    accumulatedAngle += percentage * 360;
    return {
      ...slice,
      strokeDasharray: `${circumference}`,
      strokeDashoffset,
      rotation,
    };
  });

  // Budget progress calculations
  const budgetPercentage = Math.min((totalExpense / budget) * 100, 100);
  const getBudgetColor = (pct) => {
    if (pct < 70) return "bg-green-500";
    if (pct < 90) return "bg-yellow-500";
    return "bg-rose-500";
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-blue-50/60 to-indigo-50/40 pb-20 text-slate-800">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* SUMMARY SECTION */}
        <SummarySection transactions={transactions} />

        {/* ANALYTICS & BUDGET STATS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* BUDGET PLANNER CARD */}
          <div className="lg:col-span-1 p-6 rounded-3xl bg-white/80 border border-slate-200/80 backdrop-blur-md flex flex-col justify-between shadow-lg shadow-slate-100/50">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Landmark className="text-blue-600" size={20} />
                  Monthly Budget
                </h3>
                {isEditingBudget ? (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveBudget}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white cursor-pointer"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => {
                        setTempBudget(budget);
                        setIsEditingBudget(false);
                      }}
                      className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsEditingBudget(true)}
                    className="text-xs text-blue-600 hover:text-blue-500 hover:underline font-semibold cursor-pointer"
                  >
                    Edit Limit
                  </button>
                )}
              </div>

              {isEditingBudget ? (
                <div className="mb-4">
                  <input
                    type="number"
                    value={tempBudget}
                    onChange={(e) => setTempBudget(Number(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-slate-800 outline-none focus:ring-2 focus:ring-blue-500 font-bold"
                  />
                </div>
              ) : (
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-3xl font-black text-slate-800">
                    ₹{totalExpense.toLocaleString()}
                  </span>
                  <span className="text-slate-500 text-sm font-semibold">
                    of ₹{budget.toLocaleString()} limit
                  </span>
                </div>
              )}

              {/* Progress bar */}
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden mb-4">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${getBudgetColor(
                    (totalExpense / budget) * 100
                  )}`}
                  style={{ width: `${budgetPercentage}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-between text-sm font-semibold">
              <span className="text-slate-500">Remaining</span>
              <span
                className={`font-bold ${
                  budget - totalExpense >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                ₹{(budget - totalExpense).toLocaleString()}
              </span>
            </div>
          </div>

          {/* SVG DONUT CHART CARD */}
          <div className="lg:col-span-2 p-6 rounded-3xl bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-100/50 backdrop-blur-md flex flex-col md:flex-row items-center gap-8">
            <div className="flex flex-col flex-1">
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Percent className="text-pink-600" size={20} />
                Expense Breakdown
              </h3>
              {chartData.length === 0 ? (
                <p className="text-slate-500 text-sm font-medium">Add some expenses to see visual breakdown.</p>
              ) : (
                <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-2">
                  {chartData.map((d, index) => (
                    <div key={index} className="flex items-center justify-between text-sm font-semibold">
                      <div className="flex items-center gap-2">
                        <span
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: d.color }}
                        ></span>
                        <span className="text-slate-600">{d.label}</span>
                      </div>
                      <span className="text-slate-800 font-extrabold">
                        ₹{d.value.toLocaleString()} ({((d.value / totalExpensesChart) * 100).toFixed(0)}%)
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {chartData.length > 0 && (
              <div className="relative flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="w-40 h-40">
                  {chartSlices.map((slice, i) => (
                    <circle
                      key={i}
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="transparent"
                      stroke={slice.color}
                      strokeWidth="11"
                      strokeDasharray={slice.strokeDasharray}
                      strokeDashoffset={slice.strokeDashoffset}
                      transform={`rotate(${slice.rotation} 50 50)`}
                      className="transition-all duration-300 hover:stroke-[13px] cursor-pointer"
                    />
                  ))}
                  <circle cx="50" cy="50" r="28" fill="#ffffff" />
                </svg>
                <div className="absolute text-center">
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-extrabold">Total Spent</p>
                  <p className="text-sm font-black text-slate-800">₹{totalExpensesChart.toLocaleString()}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* INPUT FORM WRAPPER */}
        <div ref={formRef} className="scroll-mt-8">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
            <h3 className="text-lg font-bold text-slate-800">
              {editingTransaction ? "Edit Transaction details" : "Add New Transaction"}
            </h3>
          </div>
          <TransactionForm
            onAdd={fetchTransactions}
            editTransaction={editingTransaction}
            clearEdit={() => setEditingTransaction(null)}
          />
        </div>

        {/* FILTERS & SEARCH CONTROL SECTION */}
        <div className="p-6 rounded-3xl bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-100/50 backdrop-blur-md space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Filter className="text-indigo-600" size={20} />
              <h3 className="text-lg font-bold text-slate-800">Filters & Sorting</h3>
            </div>
            <button
              onClick={() => {
                setSearch("");
                setFilterType("all");
                setFilterCategory("all");
                setStartDate("");
                setEndDate("");
                setSortBy("newest");
              }}
              className="text-xs text-indigo-600 hover:text-indigo-500 hover:underline font-bold cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Search */}
            <div className="relative lg:col-span-2">
              <Search className="absolute left-3 top-3 text-slate-400" size={16} />
              <input
                type="text"
                placeholder="Search transaction..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition"
              />
            </div>

            {/* Type Filter */}
            <div>
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setFilterCategory("all"); // Reset category on type shift
                }}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-medium"
              >
                <option value="all">All Types</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-medium"
              >
                <option value="all">All Categories</option>
                {filterType === "all" ? (
                  <>
                    <option disabled className="text-gray-400">--- Income ---</option>
                    <option value="Salary">💼 Salary</option>
                    <option value="Freelance">💻 Freelance</option>
                    <option value="Investment">📈 Investment</option>
                    <option value="Gifts">🎁 Gifts</option>
                    <option disabled className="text-gray-400">--- Expense ---</option>
                    <option value="Food">🍔 Food</option>
                    <option value="Rent">🏠 Rent</option>
                    <option value="Shopping">🛍️ Shopping</option>
                    <option value="Travel">✈️ Travel</option>
                    <option value="Utilities">🔌 Utilities</option>
                    <option value="Entertainment">🎬 Entertainment</option>
                    <option value="Other">📦 Other</option>
                  </>
                ) : filterType === "income" ? (
                  <>
                    <option value="Salary">💼 Salary</option>
                    <option value="Freelance">💻 Freelance</option>
                    <option value="Investment">📈 Investment</option>
                    <option value="Gifts">🎁 Gifts</option>
                    <option value="Other">📦 Other</option>
                  </>
                ) : (
                  <>
                    <option value="Food">🍔 Food</option>
                    <option value="Rent">🏠 Rent</option>
                    <option value="Shopping">🛍️ Shopping</option>
                    <option value="Travel">✈️ Travel</option>
                    <option value="Utilities">🔌 Utilities</option>
                    <option value="Entertainment">🎬 Entertainment</option>
                    <option value="Other">📦 Other</option>
                  </>
                )}
              </select>
            </div>

            {/* Date Start */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">From</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            {/* Date End */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">To</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 gap-4">
            <p className="text-xs text-slate-500 font-medium">
              Showing <span className="font-bold text-slate-800">{sortedTransactions.length}</span> of{" "}
              <span className="font-bold text-slate-800">{transactions.length}</span> total transactions.
            </p>

            {/* Sort Controls */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs text-slate-500 shrink-0 font-semibold">Sort By</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer font-medium"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="amount-high">Amount (High to Low)</option>
                <option value="amount-low">Amount (Low to High)</option>
              </select>
            </div>
          </div>
        </div>

        {/* TRANSACTIONS CONTAINER */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            📊 Transactions Record
          </h3>
          <TransactionList
            transactions={sortedTransactions}
            onDelete={deleteTransaction}
            onEdit={handleEdit}
          />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
