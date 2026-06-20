import { useState } from "react";
import { auth } from "../firebase";
import { deleteUser } from "firebase/auth";

const DeleteAccountModal = ({ onClose, onDelete }) => {
  const [confirmText, setConfirmText] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (confirmText !== "DELETE") {
      setError('Type "DELETE" to confirm');
      return;
    }
    setLoading(true);
    try {
      await deleteUser(auth.currentUser);
      onDelete(); // will log out automatically after deletion
    } catch (err) {
      if (err.code === "auth/requires-recent-login") {
        setError("Please sign out and sign in again to delete your account.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-red-600 dark:text-red-400 mb-2">Delete Account</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          This action is <strong>permanent</strong>. All your transactions will be deleted forever.
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
          Type <strong>DELETE</strong> below to confirm:
        </p>
        <input
          type="text"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          className="w-full px-3 py-2 border rounded dark:bg-gray-700 dark:border-gray-600"
          placeholder="DELETE"
        />
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={loading}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "Deleting..." : "Permanently Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteAccountModal;