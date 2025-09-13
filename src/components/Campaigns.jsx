import { useState } from "react";

export default function Campaigns() {
  const [name, setName] = useState("");
  const [numbers, setNumbers] = useState("");
  const [message, setMessage] = useState("");
  const [campaigns, setCampaigns] = useState([]);
  const [status, setStatus] = useState(null);

  const saveCampaign = () => {
    if (!name || !numbers || !message) {
      setStatus("⚠️ Please fill all fields.");
      return;
    }
    const newCampaign = { id: Date.now(), name, numbers, message };
    setCampaigns([...campaigns, newCampaign]);
    setName("");
    setNumbers("");
    setMessage("");
    setStatus("✅ Campaign saved locally.");
  };

  return (
    <div style={{
      background: "#1e293b",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
    }}>
      <h2 style={{ color: "#38bdf8" }}>Campaigns (this page is not edited if u need this funcnality then edit this page)</h2>
      <p style={{ fontSize: "14px", color: "#94a3b8" }}>
        Save and manage message campaigns (local only for now).
      </p>

      <input
        type="text"
        placeholder="Campaign name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "6px",
          border: "1px solid #334155",
          background: "#0f172a",
          color: "#f1f5f9"
        }}
      />

      <textarea
        placeholder="Enter numbers"
        value={numbers}
        onChange={(e) => setNumbers(e.target.value)}
        rows={4}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "6px",
          border: "1px solid #334155",
          background: "#0f172a",
          color: "#f1f5f9"
        }}
      />

      <textarea
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "6px",
          border: "1px solid #334155",
          background: "#0f172a",
          color: "#f1f5f9"
        }}
      />

      <button
        onClick={saveCampaign}
        style={{
          background: "#38bdf8",
          color: "#0f172a",
          border: "none",
          padding: "10px 16px",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Save Campaign
      </button>

      {status && (
        <p style={{ marginTop: "12px", color: "#fbbf24" }}>{status}</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <h3>Saved Campaigns</h3>
        {campaigns.length === 0 ? (
          <p style={{ color: "#94a3b8" }}>No campaigns yet.</p>
        ) : (
          <ul>
            {campaigns.map((c) => (
              <li key={c.id} style={{ margin: "6px 0" }}>
                <strong>{c.name}</strong> — {c.numbers.split(",").length} numbers
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
