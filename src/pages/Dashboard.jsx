import Layout from "../components/Layout";
import Header from "../components/Header";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import TransactionsTable from "../components/TransactionsTable";
import Insights from "../components/Insights";
import RightPanel from "../components/RightPanel";
import { useApp } from "../context/AppContext";

export default function Dashboard() {
  const { role, setRole } = useApp();

  return (
    <Layout right={<RightPanel />}>
      <Header role={role} setRole={setRole}/>
      <DashboardCards />
      <Charts />
      <Insights />
      <TransactionsTable />
    </Layout>
  );
}