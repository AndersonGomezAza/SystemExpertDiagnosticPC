import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";
import { Outlet } from "react-router-dom";

export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-content">
        <Header />
        <div className="dashboard-page">{children}</div>
        <Outlet />
      </div>
    </div>
  );
}
