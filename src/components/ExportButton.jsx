import { formatCurrency } from "../utils/currency";

const ExportButton = ({ transactions, currency }) => {
  const exportToCSV = () => {
    if (transactions.length === 0) {
      alert("No transactions to export.");
      return;
    }

    const headers = ["Date", "Description", "Amount", "Category", "Currency"];
    const rows = transactions.map((t) => [
      new Date(t.timestamp).toLocaleString(),
      t.text,
      formatCurrency(t.amount, currency),
      t.category,
      currency,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `flowtrack_export_${new Date().toISOString().slice(0, 19)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={exportToCSV}
      className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
    >
      📄 Export CSV
    </button>
  );
};

export default ExportButton;