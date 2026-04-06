import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function TransactionsTable() {
  const { transactions, setTransactions, role } = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(search.toLowerCase()) &&
    (filter === "all" || t.type === filter)
  );

  return (
    <div className="bg-white p-5 rounded-xl shadow mt-6">

     
      <div className="flex gap-3 mb-4">
        <input
          placeholder="Search..."
          className="border px-3 py-2 rounded-lg w-1/2"
          onChange={e => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded-lg"
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

     
      {role === "admin" && (
        <button
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg mb-4 transition"
          onClick={() =>
            setTransactions([
              ...transactions,
              {
                id: Date.now(),
                date: "Apr 5",
                amount: 1000,
                category: "New",
                type: "expense"
              }
            ])
          }
        >
          + Add Transaction
        </button>
      )}

      <div className="space-y-2">
        {filtered.map(t => (
          <div
            key={t.id}
            className="flex justify-between bg-gray-50 p-3 rounded-lg border hover:shadow-sm transition"
          >
            <span>{t.date}</span>
            <span>{t.category}</span>
            <span className="font-semibold">₹{t.amount}</span>
          </div>
        ))}
      </div>
    </div>
  );
}