import { useState } from "react";
import { useLogs } from "../context/LogsContext";
import LogModal from "./LogModal";
import { saveAs } from "file-saver";

export default function Logs() {
  const { logs, retryLog } = useLogs();
  const [selectedLog, setSelectedLog] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const truncate = (text, maxLength = 50) => {
    if (!text) return "";
    return text.length > maxLength ? text.slice(0, maxLength) + "...more" : text;
  };

  // Filtering + searching
  const filteredLogs = logs.filter((log) => {
    if (filter !== "all" && log.type !== filter && log.status !== filter) return false;
    if (search) {
      const text = `${log.number || ""} ${log.message || ""} ${log.caption || ""} ${log.file || ""}`.toLowerCase();
      return text.includes(search.toLowerCase());
    }
    return true;
  });

  // Export CSV
  const handleExportCSV = () => {
    const csv = [
      ["Type", "Number(s)", "Message/Caption", "File", "Status"].join(","),
      ...logs.map((l) =>
        [
          l.type,
          l.number || (l.numbers ? l.numbers.map((n) => `${n.number}(${n.status})`).join("; ") : ""),
          l.message || l.caption || "",
          l.file || "",
          l.status,
        ].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "logs.csv");
  };

  return (
    <div>
      <h2 style={{ color: "#38bdf8", marginBottom: "10px" }}>Activity Logs</h2>

      {/* Search + Filter + Export */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search logs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #334155",
            background: "#1e293b",
            color: "#f1f5f9",
          }}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #334155",
            background: "#1e293b",
            color: "#f1f5f9",
          }}
        >
          <option value="all">All</option>
          <option value="delivered">Delivered</option>
          <option value="failed">Failed</option>
          <option value="bulk">Bulk</option>
          <option value="media">Media</option>
        </select>

        <button
          onClick={handleExportCSV}
          style={{
            background: "#38bdf8",
            padding: "8px 14px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            color: "#fff",
          }}
        >
          Export CSV
        </button>
      </div>

      {/* Logs List */}
      {filteredLogs.length === 0 ? (
        <p>No activity yet</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {filteredLogs.map((log) => (
            <li
              key={log.id}
              onClick={() => setSelectedLog(log)}
              style={{
                marginBottom: "12px",
                padding: "12px",
                background: "#1e293b",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div>
                  <strong>{log.type?.toUpperCase()}</strong>{" "}
                  {log.type === "bulk"
                    ? `→ ${log.numbers?.length} numbers`
                    : log.type === "media"
                    ? `→ ${log.number || "—"} ${log.file || ""}`
                    : `→ ${log.number || log.file || "—"}`}
                  {log.message && (
                    <span style={{ marginLeft: "6px", color: "#94a3b8" }}>
                      {truncate(log.message)}
                    </span>
                  )}
                </div>
                <span
                  style={{
                    color:
                      log.status === "delivered"
                        ? "#22c55e"
                        : log.status === "failed"
                        ? "#ef4444"
                        : "#94a3b8",
                  }}
                >
                  {log.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Modal with file/media preview */}
      {selectedLog && (
        <LogModal
          log={selectedLog}
          onClose={() => setSelectedLog(null)}
          retryLog={retryLog}
        />
      )}
    </div>
  );
}
