import { useState } from "react";
import api from "./api";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const login = async () => {
    try {
      const res = await api.post("/api/auth/login", form);
      alert("Welcome " + res.data.name);
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <>
      <h2>Login</h2>
      <input name="email" placeholder="Email" onChange={handleChange} /><br/>
      <input name="password" type="password" placeholder="Password" onChange={handleChange} /><br/>
      <button onClick={login}>Login</button>
    </>
  );
}
