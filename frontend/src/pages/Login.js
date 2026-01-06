import { useState } from "react";
import axios from "axios";
import { setToken } from "../utils/auth";
import AuthLayout from "../components/AuthLayout";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });
    setToken(res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <AuthLayout>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Login</button>
      </form>
      <div className="auth-link">
        Don’t have an account? <Link to="/register">Register</Link>
      </div>
    </AuthLayout>
  );
}
