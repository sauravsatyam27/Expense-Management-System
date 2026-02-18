const SummaryCard = ({ title, amount }) => {
  return (
    <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg hover:scale-105 transition">
      <h3 className="text-gray-300 text-sm uppercase tracking-wide">
        {title}
      </h3>

      <p className="text-3xl font-bold text-white mt-2">
        ₹ {amount}
      </p>
    </div>
  );
};

export default SummaryCard;
