export function Card({ children }) {
  return (
    <div
      style={{
        background: "#1e293b",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div>{children}</div>;
}
