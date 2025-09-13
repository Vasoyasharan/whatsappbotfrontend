import { useState } from "react";
import { useLogs } from "../context/LogsContext";
import { toast } from "react-toastify";

export default function SendForm() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const { addLog } = useLogs();

  const validatePhone = (num) => /^\d{12}$/.test(num);

  const handleSend = async () => {
    if (!number || !message) {
      setError("");
      return toast.error("Enter number & message");
    }
    if (!validatePhone(number)) {
      setError("Number must be exactly 12 digits (2 for country code, 10 for mobile).");
      return;
    }
    setError("");
    setStatus("sending"); // UI only, not logs

    try {
      // 🔹 Fake API call — replace with backend call
      // await new Promise((res) => setTimeout(res, 1500));

      // Force to Fail the send msg to test "Retry Function"
      throw new Error("Simulated failure");


      setStatus("delivered");
      addLog({ type: "single", number, message, status: "delivered" });
      toast.success("Message delivered ✅");
    } catch (err) {
      setStatus("failed");
      addLog({ type: "single", number, message, status: "failed" });
      toast.error("Failed to send ❌");
    }
  };

  const handleNew = () => {
    if (number || message) {
      addLog({ type: "draft-cleared", number, message, status: "discarded" });
    }
    setNumber("");
    setMessage("");
    setStatus("idle");
    setError("");
  };

  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "10px" }}>
      <h2 style={{ color: "#38bdf8" }}>Send Single Message</h2>

      <input
        type="text"
        placeholder="Enter number e.g. 919876543210"
        value={number}
        maxLength={12}
        onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
        style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "6px" }}
      />
      {error && (
        <span style={{ color: "red", fontSize: "0.95em" }}>{error}</span>
      )}

      <textarea
        placeholder="Enter message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        style={{ width: "100%", padding: "10px", margin: "10px 0", borderRadius: "6px" }}
      />

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={handleSend}
          disabled={status === "sending"}
          style={{
            background: status === "sending" ? "#94a3b8" : "#38bdf8",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: status === "sending" ? "not-allowed" : "pointer",
          }}
        >
          {status === "sending" ? "Sending..." : "Send"}
        </button>

        <button
          onClick={handleNew}
          style={{
            background: "#f87171",
            padding: "10px 16px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          New
        </button>
      </div>
    </div>
  );
}
