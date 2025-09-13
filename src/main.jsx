import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { LogsProvider } from "./context/LogsContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LogsProvider>
      <App />
      <ToastContainer position="top-right" autoClose={3000} theme="dark" />
    </LogsProvider>
  </React.StrictMode>
);
