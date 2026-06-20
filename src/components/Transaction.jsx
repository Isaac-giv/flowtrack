import { useState } from "react";
import { formatCurrency } from "../utils/currency";
import EditModal from "./EditModal";

const Transaction = ({ transaction, onDelete, onUpdate, currency }) => {
  const { id, text, amount, category } = transaction;
  const [isEditOpen, setIsEditOpen] = useState(false);

  const sign = amount >= 0 ? "+" : "-";

  const getCategoryColor = (cat) => {
    const colors = {
      Food: "bg-yellow-100 text-yellow-800",
      Transport: "bg-blue-100 text-blue-800",
      Shopping: "bg-pink-100 text-pink-800",
      Bills: "bg-purple-100 text-purple-800",
      Entertainment: "bg-green-100 text-green-800",
      Income: "bg-emerald-100 text-emerald-800",
      Other: "bg-gray-100 text-gray-800",
    };
    return colors[cat] || colors.Other;
  };

  return (
    <>
      <li
        className={`flex justify-between items-center bg-white dark:bg-gray-700 p-3 rounded border-l-4 shadow-sm ${
          amount >= 0 ? "border-green-500" : "border-red-500"
        }`}
      >
        <div className="flex flex-col">
          <span className="text-gray-700 dark:text-gray-200 font-medium">{text}</span>
          <span
            className={`text-xs px-2 py-0.5 rounded-full inline-block w-fit mt-1 ${getCategoryColor(
              category
            )}`}
          >
            {category}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className={amount >= 0 ? "text-green-600" : "text-red-600"}>
            {sign}{formatCurrency(amount, currency)}
          </span>
          <button
            onClick={() => setIsEditOpen(true)}
            className="text-blue-500 hover:text-blue-700 text-sm font-medium"
          >
            ✎
          </button>
          <button
            onClick={() => onDelete(id)}
            className="text-red-500 hover:text-red-700 text-sm font-medium"
          >
            ✕
          </button>
        </div>
      </li>

      {isEditOpen && (
        <EditModal
          transaction={transaction}
          onClose={() => setIsEditOpen(false)}
          onSave={(updated) => onUpdate(id, updated)}
        />
      )}
    </>
  );
};

export default Transaction;