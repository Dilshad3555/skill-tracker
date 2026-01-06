import "../styles/dashboardNavbar.css";
import logo from "../assets/logo.png";
import { logout } from "../utils/auth";

export default function DashboardNavbar() {
  return (
    <div className="dashboard-navbar">
      <div className="brand">
        <img src={logo} alt="Skill Tracker" />
        <span>Skill Tracker</span>
      </div>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
