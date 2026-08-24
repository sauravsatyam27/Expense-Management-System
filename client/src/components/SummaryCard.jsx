import { ArrowUpRight, ArrowDownRight, Wallet } from "lucide-react";

const SummaryCard = ({ title, amount }) => {
  const isIncome = title === "Income";
  const isExpense = title === "Expense";

  let iconElement = <Wallet className="text-blue-600" size={24} />;
  let cardStyle = "border-blue-200 bg-blue-50/80 hover:bg-blue-100/80 shadow-blue-100/50";
  let textColor = "text-blue-600";

  if (isIncome) {
    iconElement = <ArrowUpRight className="text-emerald-600" size={24} />;
    cardStyle = "border-emerald-200 bg-emerald-50/80 hover:bg-emerald-100/80 shadow-emerald-100/50";
    textColor = "text-emerald-600";
  } else if (isExpense) {
    iconElement = <ArrowDownRight className="text-rose-600" size={24} />;
    cardStyle = "border-rose-200 bg-rose-50/80 hover:bg-rose-100/80 shadow-rose-100/50";
    textColor = "text-rose-600";
  }

  return (
    <div className={`p-6 rounded-3xl border shadow-lg hover:scale-[1.03] active:scale-[0.99] transition duration-300 flex justify-between items-center ${cardStyle}`}>
      <div>
        <h3 className="text-slate-500 text-xs uppercase font-extrabold tracking-wider">
          {title}
        </h3>
        <p className={`text-3xl font-extrabold mt-2 tracking-tight ${textColor}`}>
          ₹{amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
      </div>
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-white border border-slate-200/50 shadow-sm`}>
        {iconElement}
      </div>
    </div>
  );
};

export default SummaryCard;
