const TransactionItem = ({ transaction, onDelete }) => {
  const isIncome = transaction.type === "income";

  return (
    <div className="flex justify-between items-center p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 shadow hover:scale-[1.02] transition">

      <div>
        <div className="flex items-center gap-3">

        <p className={`font-semibold ${
            isIncome ? "text-green-400" : "text-red-400"
          }`}>  {transaction.type.toUpperCase()} 
       </p>
          
              <p className="text-white text-lg"> {transaction.category}</p>
              <p className="text-white text-lg"> {transaction.date}</p>
        </div>

        <p className="text-white text-lg">₹ {transaction.amount}</p>
        
      </div>

      <button
        onClick={() => onDelete(transaction._id)}
        className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white transition"
      >
        Delete
      </button>
    </div>
  );
};

export default TransactionItem;
