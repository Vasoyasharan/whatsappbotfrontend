import { useState } from "react";
import { useLogs } from "../context/LogsContext";
import { toast } from "react-toastify";

export default function MediaUpload() {
  const [number, setNumber] = useState("");
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const { addLog } = useLogs();

  // placeholder max size (20 MB)
  const MAX_FILE_SIZE = 20 * 1024 * 1024;

  const validatePhone = (num) => /^\d{12}$/.test(num);

  const handleSend = async () => {
    if (!number) {
      setError("");
      return toast.error("Please enter a number");
    }
    if (!validatePhone(number)) {
      setError("Number must be exactly 12 digits (2 for country code, 10 for mobile).");
      return;
    }
    if (!file) {
      setError("");
      return toast.error("Please select a media file");
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("");
      return toast.error("File too large (max 20MB for now)");
    }

    setError("");
    setStatus("sending");

    try {
      // 🔹 Fake API call — replace with backend fetch
      await new Promise((res) => setTimeout(res, 2000));

      setStatus("delivered");
      addLog({
        type: "media",
        number,
        file: file.name,
        message,
        status: "delivered",
      });
      toast.success("Media delivered ✅");
    } catch (err) {
      setStatus("failed");
      addLog({
        type: "media",
        number,
        file: file.name,
        message,
        status: "failed",
      });
      toast.error("Media send failed ❌");
    }
  };

  const handleNew = () => {
    setNumber("");
    setMessage("");
    setFile(null);
    setStatus("idle");
    setError("");
  };

  return (
    <div style={{ background: "#1e293b", padding: "20px", borderRadius: "10px" }}>
      <h2 style={{ color: "#38bdf8" }}>Media Upload</h2>

      {/* Number input */}
      <input
        type="text"
        placeholder="Enter number (e.g. 919876543210)"
        value={number}
        maxLength={12}
        onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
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
        placeholder="Enter caption (optional)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        style={{
          width: "100%",
          padding: "10px",
          margin: "10px 0",
          borderRadius: "6px",
        }}
      />

      {/* File input */}
      <input
        type="file"
        accept="image/*,video/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ margin: "10px 0", color: "#f1f5f9" }}
      />

      {file && (
        <p style={{ margin: "8px 0", color: "#94a3b8" }}>
          Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
        </p>
      )}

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
