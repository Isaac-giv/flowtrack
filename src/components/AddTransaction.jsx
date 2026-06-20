import { useState } from "react";

const categories = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Income",
  "Other",
];

const AddTransaction = ({ onAdd }) => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || amount === "") return;

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return;

    onAdd({
      text: text.trim(),
      amount: numAmount,
      category,
    });
    setText("");
    setAmount("");
    setCategory("Other");
  };

  return (
    <div className="mb-6">
      <h3 className="text-gray-700 dark:text-gray-300 font-semibold border-b pb-2 mb-3">
        Add new transaction
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">
            Description
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Enter description..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>
        <div className="mb-3">
          <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Negative = expense, positive = income"
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-600 dark:text-gray-400 text-sm mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-400 dark:bg-gray-700 dark:text-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add transaction
        </button>
      </form>
    </div>
  );
};

export default AddTransaction;