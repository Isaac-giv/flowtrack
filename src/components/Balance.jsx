import { formatCurrency } from "../utils/currency";

const Balance = ({ transactions, currency }) => {
  const total = transactions.reduce((acc, curr) => acc + curr.amount, 0);
  return (
    <div className="mb-6">
      <h2 className="text-gray-500 dark:text-gray-400 text-sm uppercase tracking-wide">
        Your Balance
      </h2>
      <p
        className={`text-3xl font-bold ${
          total >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {formatCurrency(total, currency)}
      </p>
    </div>
  );
};

export default Balance;