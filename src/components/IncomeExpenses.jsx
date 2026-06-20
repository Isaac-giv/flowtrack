import { formatCurrency } from "../utils/currency";

const IncomeExpenses = ({ transactions, currency }) => {
  const amounts = transactions.map((t) => t.amount);
  const income = amounts.filter((a) => a > 0).reduce((acc, a) => acc + a, 0);
  const expense =
    amounts.filter((a) => a < 0).reduce((acc, a) => acc + a, 0) * -1;

  return (
    <div className="flex justify-between bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-6 shadow-sm">
      <div className="text-center flex-1 border-r border-gray-200 dark:border-gray-600">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm uppercase">Income</h3>
        <p className="text-green-600 text-xl font-semibold">{formatCurrency(income, currency)}</p>
      </div>
      <div className="text-center flex-1">
        <h3 className="text-gray-500 dark:text-gray-400 text-sm uppercase">Expense</h3>
        <p className="text-red-600 text-xl font-semibold">{formatCurrency(expense, currency)}</p>
      </div>
    </div>
  );
};

export default IncomeExpenses;