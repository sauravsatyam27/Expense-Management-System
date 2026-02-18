import TransactionItem from "./TransactionItem";

const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div className="space-y-4">
      {transactions.length === 0 && (
        <p className="text-gray-400 text-center">
          No transactions yet
        </p>
      )}

      {transactions.map((t) => (
        <TransactionItem
          key={t._id}
          transaction={t}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TransactionList;
