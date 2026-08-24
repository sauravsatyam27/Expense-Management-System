const TransactionTypeSelect = ({ type, setType }) => {
  return (
    <div className="relative w-44">
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-full appearance-none px-4 py-3 pr-10 rounded-xl
                   bg-slate-50 text-slate-800
                   border border-slate-200 shadow-sm
                   focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-semibold cursor-pointer"
      >
        <option className="bg-white text-slate-800" value="expense">💸 Expense</option>
        <option className="bg-white text-slate-800" value="income">💰 Income</option>
      </select>

      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
        ▼
      </span>
    </div>
  );
};

export default TransactionTypeSelect;
