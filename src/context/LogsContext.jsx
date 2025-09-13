import { createContext, useContext, useState } from "react";

const LogsContext = createContext();

export function LogsProvider({ children }) {
  const [logs, setLogs] = useState([]);

  const addLog = (log) => {
    // don’t store discarded/drafts
    if (log.status === "discarded") return;
    setLogs((prev) => [...prev, { id: Date.now(), ...log }]);
  };

  // 📊 Stats calculation
  const stats = {
    total: logs.length,
    delivered: logs.filter((l) => l.status === "delivered").length,
    failed: logs.filter((l) => l.status === "failed").length,
  };

  return (
    <LogsContext.Provider value={{ logs, addLog, stats }}>
      {children}
    </LogsContext.Provider>
  );
}

export const useLogs = () => useContext(LogsContext);
