import { useApp } from "../context/AppContext";

export default function DashboardCards() {
  const { transactions } = useApp();

  const income = transactions.filter(t => t.type === "income")
    .reduce((a,b)=>a+b.amount,0);

  const expense = transactions.filter(t => t.type === "expense")
    .reduce((a,b)=>a+b.amount,0);

  return (
    <div className="grid grid-cols-4 gap-4">
      <div className="bg-purple-500 text-white p-4 rounded-xl">Income ₹{income}</div>
      <div className="bg-orange-500 text-white p-4 rounded-xl">Expense ₹{expense}</div>
      <div className="bg-blue-500 text-white p-4 rounded-xl">Goal ₹9254</div>
      <div className="bg-green-500 text-white p-4 rounded-xl">Tx {transactions.length}</div>
    </div>
  );
}