export default function Header({ role, setRole }) {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-bold">Welcome, Mohammad Uvaish 👋</h1>

      <div className="flex gap-3">
        <input className="border px-3 py-2 rounded-lg" placeholder="Search..." />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2"
        >
          <option value="viewer">Viewer</option>
          <option value="admin">Admin</option>
        </select>
      </div>
    </div>
  );
}