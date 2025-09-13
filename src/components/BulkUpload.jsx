import { useState } from "react";
import { useLogs } from "../context/LogsContext";
import { toast } from "react-toastify";

export default function BulkUpload() {
  const [numbers, setNumbers] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const { addLog } = useLogs();

  const validatePhone = (num) => /^\d{12}$/.test(num);

  const handleSend = async () => {
    if (!numbers) {
      setError("");
      return toast.error("Enter at least one number");
    }
    if (!message) {
      setError("");
      return toast.error("Enter a message");
    }

    const numberList = numbers.split(",").map((n) => n.trim()).filter(Boolean);
    const invalidNumbers = numberList.filter((num) => !validatePhone(num));
    if (invalidNumbers.length > 0) {
      setError(`Invalid numbers: ${invalidNumbers.join(", ")}. Each must be 12 digits.`);
      return;
    }
    setError("");
    setStatus("sending"); // UI only

    try {
      // 🔹 Fake API call — replace with backend
      await new Promise((res) => setTimeout(res, 2000));

      // For now, mark all numbers as delivered (later backend can set each)
      const results = numberList.map((num) => ({ number: num, status: "delivered" }));

      setStatus("delivered");
      addLog({
        type: "bulk",
        numbers: results,
        message,
        status: "delivered",
      });
      toast.success("Bulk message sent ✅");
    } catch {
      const results = numberList.map((num) => ({ number: num, status: "failed" }));
      setStatus("failed");
      addLog({
        type: "bulk",
        numbers: results,
        message,
        status: "failed",
      });
      toast.error("Bulk message failed ❌");
    }
  };

  const handleNew = () => {
    if (numbers || message) {
      addLog({
        type: "draft-cleared",
        numbers: numbers.split(",").map((n) => n.trim()),
        message,
        status: "discarded",
      });
    }
    setNumbers("");
    setMessage("");
    setStatus("idle");
    setError("");
  };

  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "10px" }}>
      <h2 style={{ color: "#38bdf8" }}>Bulk Send</h2>

      {/* Numbers input */}
      <textarea
        placeholder="Enter numbers (e.g. 919876543210,918800112233)"
        value={numbers}
        onChange={(e) => setNumbers(e.target.value.replace(/[^\d,]/g, ""))}
        rows={3}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "6px",
        }}
      />
      {error && (
        <span style={{ color: "red", fontSize: "0.95em" }}>{error}</span>
      )}

      {/* Message input */}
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
        }}
      />

      {/* Actions */}
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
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

