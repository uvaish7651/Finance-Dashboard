export default function Layout({ children, right }) {
  return (
    <div className="flex min-h-screen bg-gray-100">

     
      <div className="w-64 bg-black text-white p-5 flex flex-col justify-between min-h-screen">
        <div>
          <h2 className="text-xl font-bold mb-6">Money T</h2>

          <ul className="space-y-3">
            <li className="bg-gray-800 p-2 rounded">Dashboard</li>
            <li className="opacity-60">Transactions</li>
            <li className="opacity-60">Analytics</li>
          </ul>
        </div>

        <button className="bg-gradient-to-r from-purple-500 to-indigo-500 p-3 rounded-xl text-sm hover:scale-105 transition">
          Switch to Pro 🚀
        </button>
      </div>

      
      <div className="flex-1 flex">
        <div className="flex-1 p-6">{children}</div>
        <div className="w-80 p-4">{right}</div>
      </div>
    </div>
  );
}