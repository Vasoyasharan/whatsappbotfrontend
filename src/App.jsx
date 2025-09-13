import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./components/Dashboard";
import SendForm from "./components/SendForm";
import BulkUpload from "./components/BulkUpload";
import MediaUpload from "./components/MediaUpload";
import Campaigns from "./components/Campaigns";
import Logs from "./components/Logs";

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/send" element={<SendForm />} />
          <Route path="/bulk" element={<BulkUpload />} />
          <Route path="/media" element={<MediaUpload />} />
          <Route path="/campaigns" element={<Campaigns />} />
          <Route path="/logs" element={<Logs />} />
        </Routes>
      </Layout>
    </Router>
  );
}
