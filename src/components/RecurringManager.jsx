import { useState, useEffect } from "react";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { formatCurrency } from "../utils/currency";

const RecurringManager = ({ userId, currency }) => {
  const [recurring, setRecurring] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Other");
  const [frequency, setFrequency] = useState("monthly");

  useEffect(() => {
    if (!userId) return;
    const q = query(collection(db, "recurring"), where("userId", "==", userId));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const rec = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setRecurring(rec);
    });
    return unsubscribe;
  }, [userId]);

  const addRecurring = async (e) => {
    e.preventDefault();
    if (!text.trim() || !amount) return;
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount)) return;

    await addDoc(collection(db, "recurring"), {
      userId,
      text: text.trim(),
      amount: numAmount,
      category,
      frequency,
      nextDue: Date.now(),
    });
    setText("");
    setAmount("");
    setShowForm(false);
  };

  const deleteRecurring = async (id) => {
    await deleteDoc(doc(db, "recurring", id));
  };

  return (
    <div className="mt-4 border-t pt-3">
      <div className="flex justify-between items-center">
        <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          🔁 Recurring Transactions
        </h4>
        <button
          onClick={() => setShowForm(!showForm)}
          className="text-xs text-blue-600 dark:text-blue-400"
        >
          {showForm ? "Cancel" : "+ Add"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={addRecurring} className="mt-2 space-y-2 text-sm">
          <input
            type="text"
            placeholder="Description"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
            required
          />
          <input
            type="number"
            placeholder="Amount (negative for expense)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Income</option>
            <option>Other</option>
          </select>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full px-2 py-1 border rounded dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
          <button type="submit" className="w-full bg-blue-600 text-white py-1 rounded">
            Save Recurring
          </button>
        </form>
      )}

      {recurring.length > 0 && (
        <ul className="mt-2 space-y-1 max-h-32 overflow-y-auto">
          {recurring.map((r) => (
            <li key={r.id} className="flex justify-between text-xs p-1 border-b dark:border-gray-700">
              <div>
                <span className="font-medium">{r.text}</span> ({r.frequency})<br />
                <span className={r.amount >= 0 ? "text-green-600" : "text-red-600"}>
                  {formatCurrency(r.amount, currency)}
                </span>
              </div>
              <button onClick={() => deleteRecurring(r.id)} className="text-red-500">✕</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecurringManager;