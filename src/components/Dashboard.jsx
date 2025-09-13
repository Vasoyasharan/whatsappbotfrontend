import { useLogs } from "../context/LogsContext";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const { stats } = useLogs();

  const data = [
    { name: "Delivered", value: stats.delivered },
    { name: "Failed", value: stats.failed },
  ];

  const COLORS = ["#38bdf8", "#f87171"];

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ color: "#38bdf8", marginBottom: "20px" }}>📊 Analytics</h2>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            flex: "1",
            minWidth: "200px",
            color: "#f1f5f9",
          }}
        >
          <h3>Total Messages</h3>
          <p style={{ fontSize: "24px", color: "#38bdf8" }}>{stats.total}</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            flex: "1",
            minWidth: "200px",
            color: "#f1f5f9",
          }}
        >
          <h3>Delivered</h3>
          <p style={{ fontSize: "24px", color: "#22c55e" }}>{stats.delivered}</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
            flex: "1",
            minWidth: "200px",
            color: "#f1f5f9",
          }}
        >
          <h3>Failed</h3>
          <p style={{ fontSize: "24px", color: "#f87171" }}>{stats.failed}</p>
        </div>
      </div>

      <div
        style={{
          background: "#1e293b",
          marginTop: "30px",
          padding: "20px",
          borderRadius: "10px",
          height: "300px",
        }}
      >
        <h3 style={{ color: "#f1f5f9" }}>Success vs Fail</h3>
        <ResponsiveContainer width="100%" height="90%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={100}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
