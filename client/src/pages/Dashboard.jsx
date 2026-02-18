import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TransactionForm from "../components/TransactionForm";
import SummarySection from "../components/SummarySection";
import TransactionList from "../components/TransactionList";
import API from "../api/api";

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);

 // ----------------------------------------------------
 //               YAHA pe fetch ho tha hai             ||
 // ----------------------------------------------------

  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data.transactions);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE =================
  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= LOAD DATA =================


  useEffect(() => {
    fetchTransactions();
    console.log("first")
  }, []);


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-8">
        <SummarySection transactions={transactions} />

        {/* pass refresh function */}
        <TransactionForm onAdd={fetchTransactions} />

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </div>
    </div>
  );
};

export default Dashboard;
