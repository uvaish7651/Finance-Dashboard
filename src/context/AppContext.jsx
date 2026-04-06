import { createContext, useContext, useState } from "react";
import { mockData } from "../data/mockData";

const AppContext = createContext();
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(mockData);
  const [role, setRole] = useState("viewer");

  return (
    <AppContext.Provider value={{ transactions, setTransactions, role, setRole }}>
      {children}
    </AppContext.Provider>
  );
}