import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";
import { useApp } from "../context/AppContext";

export default function Charts() {
  const { transactions } = useApp();


  const data = transactions;


  const expenseData = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => {
      const existing = acc.find(item => item.category === curr.category);

      if (existing) {
        existing.amount += curr.amount;
      } else {
        acc.push({
          category: curr.category,
          amount: curr.amount
        });
      }

      return acc;
    }, []);


  const COLORS = ["#6366f1", "#22c55e", "#f97316", "#ef4444"];

  return (
    <div className="grid md:grid-cols-2 gap-4 mt-6">

      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="mb-2 font-semibold">Trend</h2>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#6366f1"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

  
      <div className="bg-white p-4 rounded-xl shadow">
        <h2 className="mb-2 font-semibold">Spending</h2>

        <PieChart width={250} height={200}>
          <Pie
            data={expenseData}
            dataKey="amount"
            nameKey="category"
            outerRadius={80}
          >
            {expenseData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </div>

    </div>
  );
}