import { Edit2, Trash2 } from "lucide-react";

const categoryIcons = {
  Salary: "💼",
  Freelance: "💻",
  Investment: "📈",
  Gifts: "🎁",
  Food: "🍔",
  Rent: "🏠",
  Shopping: "🛍️",
  Travel: "✈️",
  Utilities: "🔌",
  Entertainment: "🎬",
  Other: "📦",
};

const TransactionItem = ({ transaction, onDelete, onEdit }) => {
  const isIncome = transaction.type === "income";
  const icon = categoryIcons[transaction.category] || "🪙";

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 rounded-2xl bg-white/85 hover:bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:scale-[1.015] transition-all duration-300 gap-4">
      {/* Details (Icon + Title/Date) */}
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner ${
          isIncome ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"
        }`}>
          {icon}
        </div>
        
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-slate-800 font-bold text-lg">{transaction.category}</span>
            <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
              isIncome ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
            }`}>
              {transaction.type}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            {new Date(transaction.date).toLocaleDateString(undefined, {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Amount + Actions */}
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
        <span className={`text-xl font-black tracking-tight ${
          isIncome ? "text-emerald-600" : "text-rose-600"
        }`}>
          {isIncome ? "+" : "-"} ₹{transaction.amount.toLocaleString()}
        </span>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(transaction)}
            className="p-2.5 rounded-xl bg-slate-50 hover:bg-amber-100 text-slate-500 hover:text-amber-700 border border-slate-200 transition duration-200 cursor-pointer hover:scale-105 active:scale-95"
            title="Edit Transaction"
          >
            <Edit2 size={15} />
          </button>
          <button
            onClick={() => onDelete(transaction._id)}
            className="p-2.5 rounded-xl bg-slate-50 hover:bg-rose-100 text-slate-500 hover:text-rose-700 border border-slate-200 transition duration-200 cursor-pointer hover:scale-105 active:scale-95"
            title="Delete Transaction"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionItem;
