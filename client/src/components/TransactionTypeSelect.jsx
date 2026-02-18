const TransactionTypeSelect = ({ type, setType }) => {
  return (
    <div className="relative w-44">
      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="w-full appearance-none px-4 py-3 pr-10 rounded-xl
                   bg-white/10 backdrop-blur-md text-white
                   border border-white/20 shadow-md
                   focus:ring-2 focus:ring-blue-500 outline-none"
      >
        <option className="bg-slate-900" value="expense">💸 Expense</option>
        <option className="bg-slate-900" value="income">💰 Income</option>
      </select>

      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
        ▼
      </span>
    </div>
  );
};

export default TransactionTypeSelect;
