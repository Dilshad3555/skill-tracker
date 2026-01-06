import { useState } from "react";
import axios from "axios";
import { setToken } from "../utils/auth";
import AuthLayout from "../components/AuthLayout";
import { Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await axios.post("http://localhost:5000/api/auth/register", {
      name,
      email,
      password,
    });
    setToken(res.data.token);
    window.location.href = "/dashboard";
  };

  return (
    <AuthLayout>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button>Create Account</button>
      </form>
      <div className="auth-link">
        Already have an account? <Link to="/login">Login</Link>
      </div>
    </AuthLayout>
  );
}
