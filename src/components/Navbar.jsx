export default function Navbar({ page, setPage }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "send", label: "Send" },
    { id: "bulk", label: "Bulk Upload" },
    { id: "media", label: "Media Upload" },
    { id: "campaigns", label: "Campaigns" },
    { id: "logs", label: "Logs" },
  ];

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 24px",
      background: "#1e293b",
      borderBottom: "2px solid #334155"
    }}>
      <h2 style={{ margin: 0, color: "#38bdf8" }}>WhatsApp Dashboard</h2>

      <div style={{ display: "flex", gap: "12px" }}>
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            style={{
              background: page === item.id ? "#38bdf8" : "transparent",
              color: page === item.id ? "#0f172a" : "#f1f5f9",
              border: "1px solid #38bdf8",
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "all 0.2s"
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
