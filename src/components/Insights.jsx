import { useApp } from "../context/AppContext";

export default function Insights() {
  const { transactions } = useApp();

  const total = transactions.reduce((a,b)=>a+b.amount,0);

  return (
    <div className="bg-white p-4 rounded-xl shadow mt-6">
      <h2>Insights</h2>
      <p>Total Spending: ₹{total}</p>
      <p>Total Transactions: {transactions.length}</p>
    </div>
  );
}