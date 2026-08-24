import React, { useState, useEffect } from "react";
import TransactionTypeSelect from "./TransactionTypeSelect";
import CategorySelect from "./CategorySelect";
import API from "../api/api";

const TransactionForm = ({ onAdd, editTransaction = null, clearEdit = null }) => {
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  // Pre-populate form when editTransaction changes
  useEffect(() => {
    if (editTransaction) {
      setType(editTransaction.type);
      setCategory(editTransaction.category);
      setAmount(editTransaction.amount.toString());
      if (editTransaction.date) {
        setDate(editTransaction.date.split("T")[0]);
      }
    } else {
      // Reset form to defaults
      setType("expense");
      setCategory("Food");
      setAmount("");
      setDate("");
    }
  }, [editTransaction]);

  // Adjust category when type changes, ensuring validity
  useEffect(() => {
    const incomeCats = ["Salary", "Freelance", "Investment", "Gifts", "Other"];
    const expenseCats = ["Food", "Rent", "Shopping", "Travel", "Utilities", "Entertainment", "Other"];

    if (type === "income" && !incomeCats.includes(category)) {
      setCategory("Salary");
    } else if (type === "expense" && !expenseCats.includes(category)) {
      setCategory("Food");
    }
  }, [type, category]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!amount || !date) {
      alert("Please enter both amount and date");
      return;
    }

    try {
      const payload = {
        type,
        category,
        amount: Number(amount),
        date,
      };

      if (editTransaction) {
        // Edit flow
        await API.put(`/transactions/${editTransaction._id}`, payload);
        if (clearEdit) clearEdit();
      } else {
        // Add flow
        await API.post("/transactions/add", payload);
        setAmount("");
        setDate("");
      }

      onAdd();
    } catch (error) {
      console.error(error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to save transaction");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col md:flex-row gap-4 p-6 rounded-2xl bg-white/85 border shadow-lg transition duration-300 ${
        editTransaction ? "border-amber-400 shadow-amber-100" : "border-slate-200/80 shadow-slate-100"
      }`}
    >
      <div className="flex flex-wrap gap-4 flex-1 items-center">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 font-bold ml-1">Type</label>
          <TransactionTypeSelect type={type} setType={setType} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 font-bold ml-1">Category</label>
          <CategorySelect category={category} setCategory={setCategory} type={type} />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 font-bold ml-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-48 bg-slate-50 text-slate-800 rounded-xl px-4 py-3 border border-slate-200 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 font-medium"
          />
        </div>

        <div className="flex-1 flex flex-col gap-1 min-w-[150px]">
          <label className="text-xs text-slate-500 font-bold ml-1">Amount (₹)</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 text-slate-800 border border-slate-200 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500 placeholder-slate-400 font-medium"
          />
        </div>
      </div>

      <div className="flex items-end gap-2">
        <button
          type="submit"
          className={`w-full md:w-auto px-6 py-3 rounded-xl font-bold transition duration-300 shadow-md transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
            editTransaction
              ? "bg-amber-500 hover:bg-amber-600 text-slate-950 shadow-amber-500/20"
              : "bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20"
          }`}
        >
          {editTransaction ? "Update" : "Add"}
        </button>

        {editTransaction && (
          <button
            type="button"
            onClick={clearEdit}
            className="w-full md:w-auto px-6 py-3 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold transition duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TransactionForm;
