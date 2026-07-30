import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useApp } from "../context/AppContext";

export default function Register() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      setUser(data.user);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <form className="auth-form" onSubmit={submit}>
      <h1>Create account</h1>
      <input placeholder="Name" required onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" type="email" required onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Password" type="password" required onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button>Register</button>
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}