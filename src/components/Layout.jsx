import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import { FaPaperPlane, FaUsers, FaFileImage, FaChartBar, FaClipboardList, FaBars } from "react-icons/fa";

export default function Layout({ children }) {
  const [open, setOpen] = useState(true);

  const menuItems = [
    { name: "Dashboard", icon: <FaChartBar />, path: "/" },
    { name: "Send", icon: <FaPaperPlane />, path: "/send" },
    { name: "Bulk", icon: <FaUsers />, path: "/bulk" },
    { name: "Media", icon: <FaFileImage />, path: "/media" },
    { name: "Campaigns", icon: <FaClipboardList />, path: "/campaigns" },
    { name: "Logs", icon: <FaClipboardList />, path: "/logs" },
  ];

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0f172a", color: "#f1f5f9" }}>
      {/* Sidebar */}
      <motion.div
        initial={{ width: 70 }}
        animate={{ width: open ? 220 : 70 }}
        transition={{ duration: 0.3 }}
        style={{
          background: "#1e293b",
          display: "flex",
          flexDirection: "column",
          boxShadow: "4px 0 10px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ padding: "20px", display: "flex", alignItems: "center" }}>
          <FaBars style={{ cursor: "pointer" }} onClick={() => setOpen(!open)} />
          {open && <h2 style={{ marginLeft: "10px" }}>WhatsApp Panel</h2>}
        </div>
        <nav style={{ flex: 1 }}>
          {menuItems.map((item, index) => (
            <NavLink
              to={item.path}
              key={index}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                padding: "12px 20px",
                cursor: "pointer",
                background: isActive ? "#334155" : "transparent",
                color: isActive ? "#38bdf8" : "#f1f5f9",
                textDecoration: "none",
              })}
            >
              {item.icon}
              {open && <span style={{ marginLeft: "12px" }}>{item.name}</span>}
            </NavLink>
          ))}
        </nav>
      </motion.div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            padding: "15px",
            borderBottom: "1px solid #334155",
            background: "#1e293b",
          }}
        >
          <h1>WhatsApp Automation</h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ padding: "20px" }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
