import Transaction from "./Transaction";

const TransactionList = ({ transactions, onDelete, onUpdate, currency }) => {
  return (
    <div className="mt-6">
      <h3 className="text-gray-700 dark:text-gray-300 font-semibold border-b pb-2 mb-3">
        Transaction History
      </h3>
      {transactions.length === 0 ? (
        <p className="text-gray-400 text-sm">No transactions yet</p>
      ) : (
        <ul className="space-y-2 max-h-80 overflow-y-auto pr-2">
          {transactions.map((t) => (
            <Transaction
              key={t.id}
              transaction={t}
              onDelete={onDelete}
              onUpdate={onUpdate}
              currency={currency}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default TransactionList;   