import React, { useState } from "react";
import TransactionTypeSelect from "./TransactionTypeSelect";
import CategorySelect from "./CategorySelect";
import API from "../api/api";

const TransactionForm = ({ onAdd }) => {
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Food");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (!amount || !date) {
    alert("Enter amount and date");
    return;
  }

  try {
    await API.post("/transactions/add", {
      type,
      category,
      amount: Number(amount),
      date,
    });

    onAdd();

    setAmount("");
    setDate("");

  } catch (error) {
    console.log(error.response?.data);
  }
};


  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-4 p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg"
    >
      <TransactionTypeSelect type={type} setType={setType} />

      <CategorySelect category={category} setCategory={setCategory} />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="w-55 bg-white/10 text-white rounded-2xl px-6 py-3"
      />

      <input
        type="number hide"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="flex-1 p-3 rounded-lg bg-slate-800 text-white border border-white/10"
      />

      <button
        type="submit"
        className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold"
      >
        Add
      </button>
    </form>
  );
};

export default TransactionForm;
