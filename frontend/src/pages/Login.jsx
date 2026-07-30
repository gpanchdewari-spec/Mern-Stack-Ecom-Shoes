import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useApp } from "../context/AppContext";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Welcome back</h1>
      <input placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button>Login</button>
      <p>Don't have an account? <Link to="/register">Register</Link></p>
    </form>
  );
}