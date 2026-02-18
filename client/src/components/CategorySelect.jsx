const CategorySelect = ({ category, setCategory }) => {
  return (
    <div className="relative w-44">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full appearance-none px-4 py-3 pr-10 rounded-xl
                      bg-white/10 backdrop-blur-md text-white
                      border border-white/20 shadow-md"
          >
            <option value="Travel">✈️ Travel</option>
            <option value="Food">🍔 Food</option>
            <option value="Shopping">🛍️ Shopping</option>
            <option value="Rent">🏠 Rent</option>
            <option value="Salary">💼 Salary</option>
            <option value="Freelance">💻 Freelance</option>
            <option value="Other">📦 Other</option>
          </select>


      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none">
        ▼
      </span>
    </div>
  );
};

export default CategorySelect;
