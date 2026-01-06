import "../styles/auth.css";
import logo from "../assets/logo.png";

export default function AuthLayout({ children }) {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <img src={logo} alt="Skill Tracker" className="auth-logo" />
        {children}
      </div>
    </div>
  );
}
