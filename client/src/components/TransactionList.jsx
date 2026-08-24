import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onDelete, onEdit }) => {
  return (
    <div className="space-y-3">
      {transactions.length === 0 && (
        <div className="p-8 rounded-2xl bg-white/5 border border-white/10 text-center text-gray-400">
          No transactions match the filters or none have been added yet.
        </div>
      )}

      {transactions.map((t) => (
        <TransactionItem
          key={t._id}
          transaction={t}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
};

export default TransactionList;
