import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { formatCurrency } from "../utils/currency";

const COLORS = ["#F59E0B", "#3B82F6", "#EC4899", "#8B5CF6", "#10B981", "#EF4444", "#6B7280"];

const Charts = ({ transactions, currency }) => {
  const expensesByCategory = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, curr) => {
      const cat = curr.category;
      acc[cat] = (acc[cat] || 0) + Math.abs(curr.amount);
      return acc;
    }, {});

  const pieData = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const now = new Date();
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    return {
      year: d.getFullYear(),
      month: d.getMonth(),
      label: monthNames[d.getMonth()] + " " + d.getFullYear().toString().slice(-2),
    };
  }).reverse();

  const monthlyData = months.map((m) => {
    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.timestamp);
      return date.getMonth() === m.month && date.getFullYear() === m.year;
    });
    const income = monthTransactions.filter((t) => t.amount > 0).reduce((sum, t) => sum + t.amount, 0);
    const expense = monthTransactions.filter((t) => t.amount < 0).reduce((sum, t) => sum + Math.abs(t.amount), 0);
    return { month: m.label, income, expense };
  });

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-gray-700 dark:text-gray-300 font-semibold border-b pb-2 mb-3">
          Expense by Category
        </h3>
        {pieData.length === 0 ? (
          <p className="text-gray-400 text-sm">No expense data</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => formatCurrency(value, currency)} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
      <div>
        <h3 className="text-gray-700 dark:text-gray-300 font-semibold border-b pb-2 mb-3">
          Monthly Trend
        </h3>
        {monthlyData.every((d) => d.income === 0 && d.expense === 0) ? (
          <p className="text-gray-400 text-sm">No monthly data</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => formatCurrency(value, currency)} />
              <Legend />
              <Bar dataKey="income" fill="#10B981" name="Income" />
              <Bar dataKey="expense" fill="#EF4444" name="Expense" />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default Charts;