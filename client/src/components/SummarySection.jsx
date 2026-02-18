import SummaryCard from "./SummaryCard";

const SummarySection = ({ transactions }) => {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <SummaryCard title="Income" amount={income} />
      <SummaryCard title="Expense" amount={expense} />
      <SummaryCard title="Balance" amount={balance} />
    </div>
  );
};

export default SummarySection;

<script>let doc = do</script>