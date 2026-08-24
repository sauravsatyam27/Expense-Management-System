const CategorySelect = ({ category, setCategory, type }) => {
  const categories =
    type === "income"
      ? [
          { value: "Salary", label: "💼 Salary" },
          { value: "Freelance", label: "💻 Freelance" },
          { value: "Investment", label: "📈 Investment" },
          { value: "Gifts", label: "🎁 Gifts" },
          { value: "Other", label: "📦 Other" },
        ]
      : [
          { value: "Food", label: "🍔 Food" },
          { value: "Rent", label: "🏠 Rent" },
          { value: "Shopping", label: "🛍️ Shopping" },
          { value: "Travel", label: "✈️ Travel" },
          { value: "Utilities", label: "🔌 Utilities" },
          { value: "Entertainment", label: "🎬 Entertainment" },
          { value: "Other", label: "📦 Other" },
        ];

  return (
    <div className="relative w-44">
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="w-full appearance-none px-4 py-3 pr-10 rounded-xl
                  bg-slate-50 text-slate-800
                  border border-slate-200 shadow-sm focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none font-semibold cursor-pointer"
      >
        {categories.map((cat) => (
          <option key={cat.value} value={cat.value} className="bg-white text-slate-800">
            {cat.label}
          </option>
        ))}
      </select>

      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
        ▼
      </span>
    </div>
  );
};

export default CategorySelect;
