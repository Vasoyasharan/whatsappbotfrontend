import { motion } from "framer-motion";

export default function LogModal({ log, onClose, retryLog }) {
  if (!log) return null;

  const copyMessage = () => {
    if (log.message) {
      navigator.clipboard.writeText(log.message);
      alert("Message copied to clipboard!");
    }
  };

  const renderMediaPreview = () => {
    if (!log.file) return null;

    const lower = log.file.toLowerCase();
    if (/\.(jpg|jpeg|png|gif|webp)$/.test(lower)) {
      return (
        <img
          src={URL.createObjectURL(log.rawFile || new File([], log.file))}
          alt="preview"
          style={{
            maxWidth: "100%",
            maxHeight: "200px",
            marginTop: "8px",
            borderRadius: "6px",
          }}
        />
      );
    }
    if (/\.(mp4|webm|mov|avi)$/.test(lower)) {
      return (
        <video
          controls
          style={{
            maxWidth: "100%",
            maxHeight: "250px",
            marginTop: "8px",
            borderRadius: "6px",
          }}
        >
          <source
            src={URL.createObjectURL(log.rawFile || new File([], log.file))}
            type="video/mp4"
          />
          Your browser does not support video playback.
        </video>
      );
    }
    return (
      <p style={{ marginTop: "8px", fontStyle: "italic", color: "#94a3b8" }}>
        {log.file}
      </p>
    );
  };

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
          width: "500px",
          maxHeight: "80vh",
          overflowY: "auto",
          color: "#f1f5f9",
        }}
      >
        <h3 style={{ color: "#38bdf8", marginBottom: "10px" }}>
          {log.type?.toUpperCase()} Log
        </h3>

        <p><strong>Status:</strong> {log.status}</p>
        {log.number && <p><strong>Number:</strong> {log.number}</p>}
        {log.numbers && (
          <div>
            <strong>Numbers:</strong>
            <ul>
              {log.numbers.map((n, i) => (
                <li key={i}>
                  {n.number} — {n.status}
                </li>
              ))}
            </ul>
          </div>
        )}
        {log.message && (
          <div style={{ marginTop: "8px" }}>
            <strong>Message:</strong>
            <div
              style={{
                background: "#0f172a",
                padding: "10px",
                borderRadius: "6px",
                marginTop: "6px",
                whiteSpace: "pre-wrap",
                wordWrap: "break-word",
              }}
            >
              {log.message}
            </div>
            <button
              onClick={copyMessage}
              style={{
                marginTop: "6px",
                background: "#38bdf8",
                border: "none",
                borderRadius: "6px",
                padding: "6px 10px",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              Copy Message
            </button>
          </div>
        )}
        {log.caption && <p><strong>Caption:</strong> {log.caption}</p>}

        {/* Media Preview */}
        {log.file && (
          <div style={{ marginTop: "12px" }}>
            <strong>Media:</strong>
            {renderMediaPreview()}
          </div>
        )}

        <p><strong>Time:</strong> {log.time}</p>

        {/* Retry for failed */}
        {log.status === "failed" && (
          <button
            onClick={() => retryLog(log)}
            style={{
              marginTop: "10px",
              background: "#ef4444",
              border: "none",
              borderRadius: "6px",
              padding: "8px 12px",
              cursor: "pointer",
              color: "#fff",
            }}
          >
            Retry
          </button>
        )}

        {/* Close */}
        <button
          onClick={onClose}
          style={{
            marginTop: "15px",
            background: "#475569",
            border: "none",
            borderRadius: "6px",
            padding: "8px 12px",
            cursor: "pointer",
            color: "#fff",
            width: "100%",
          }}
        >
          Close
        </button>
      </motion.div>
    </div>
  );
}
