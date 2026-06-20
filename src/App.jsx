import { useState, useEffect } from "react";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import Balance from "./components/Balance";
import IncomeExpenses from "./components/IncomeExpenses";
import TransactionList from "./components/TransactionList";
import AddTransaction from "./components/AddTransaction";
import Charts from "./components/Charts";
import Auth from "./components/Auth";
import DarkModeToggle from "./components/DarkModeToggle";
import ExportButton from "./components/ExportButton";
import DeleteAccountModal from "./components/DeleteAccountModal";
import RecurringManager from "./components/RecurringManager";
import LandingPage from "./components/LandingPage";
import { currencies } from "./utils/currency";

const App = () => {
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [transactions, setTransactions] = useState([]);
  const [loadingTx, setLoadingTx] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currency, setCurrency] = useState("USD");

  // Auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return unsubscribe;
  }, []);

  // Real‑time transactions for logged in user
  useEffect(() => {
    if (!user) {
      setTransactions([]);
      setLoadingTx(false);
      return;
    }

    setLoadingTx(true);
    const q = query(
      collection(db, "transactions"),
      where("userId", "==", user.uid)
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs
        .map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        .sort((a, b) => b.timestamp - a.timestamp);
      setTransactions(txs);
      setLoadingTx(false);
    });
    return unsubscribe;
  }, [user]);

  // Recurring transaction scheduler
  useEffect(() => {
    if (!user) return;

    const checkRecurring = async () => {
      const q = query(collection(db, "recurring"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      const now = Date.now();
      const oneDay = 24 * 60 * 60 * 1000;

      for (const docSnap of snapshot.docs) {
        const rec = docSnap.data();
        if (rec.nextDue <= now) {
          // Create new transaction
          await addDoc(collection(db, "transactions"), {
            text: rec.text,
            amount: rec.amount,
            category: rec.category,
            userId: user.uid,
            timestamp: now,
          });
          // Calculate next due date
          let nextDue = rec.nextDue;
          if (rec.frequency === "weekly") nextDue += 7 * oneDay;
          else if (rec.frequency === "monthly") nextDue += 30 * oneDay;
          await updateDoc(doc(db, "recurring", docSnap.id), { nextDue });
        }
      }
    };

    const interval = setInterval(checkRecurring, 60 * 60 * 1000); // every hour
    checkRecurring(); // immediate check on mount
    return () => clearInterval(interval);
  }, [user]);

  const addTransaction = async (transaction) => {
    if (!user) return;
    await addDoc(collection(db, "transactions"), {
      ...transaction,
      userId: user.uid,
      timestamp: Date.now(),
    });
  };

  const deleteTransaction = async (id) => {
    await deleteDoc(doc(db, "transactions", id));
  };

  const updateTransaction = async (id, updatedData) => {
    await updateDoc(doc(db, "transactions", id), updatedData);
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handleAccountDeleted = () => {
    setShowDeleteModal(false);
    // signOut is automatically triggered by Firebase after deleteUser
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:bg-gray-900">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return <LandingPage />;
  }

  if (loadingTx) {
    return (
      <div className="min-h-screen flex items-center justify-center dark:bg-gray-900">
        <p className="text-gray-500 dark:text-gray-400">Loading your transactions...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden p-6 transition-colors">
          <div className="flex flex-wrap justify-between items-center mb-6 pb-2 border-b dark:border-gray-700">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white">💰 FlowTrack</h1>
            <div className="flex items-center gap-3">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 dark:text-white"
              >
                {currencies.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} - {c.symbol}
                  </option>
                ))}
              </select>
              <ExportButton transactions={transactions} currency={currency} />
              <DarkModeToggle />
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="w-8 h-8 rounded-full"
                />
              )}
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {user.displayName || user.email}
              </span>
              <button
                onClick={() => setShowDeleteModal(true)}
                className="text-sm text-red-500 hover:text-red-700"
                title="Delete account"
              >
                🗑️
              </button>
              <button
                onClick={handleLogout}
                className="text-sm text-red-500 hover:text-red-700"
              >
                Sign out
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Balance transactions={transactions} currency={currency} />
              <IncomeExpenses transactions={transactions} currency={currency} />
              <AddTransaction onAdd={addTransaction} />
              <RecurringManager userId={user.uid} currency={currency} />
            </div>
            <div>
              <Charts transactions={transactions} currency={currency} />
              <TransactionList
                transactions={transactions}
                onDelete={deleteTransaction}
                onUpdate={updateTransaction}
                currency={currency}
              />
            </div>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <DeleteAccountModal
          onClose={() => setShowDeleteModal(false)}
          onDelete={handleAccountDeleted}
        />
      )}
    </div>
  );
};

export default App;