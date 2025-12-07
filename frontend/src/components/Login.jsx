import React, { useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
  
      if (res.status === 200 && res.data.token) {
        localStorage.setItem("token", res.data.token); // ✅ Save token
        alert("Login successful ✅");
        navigate("/dashboard"); // ✅ Redirect to dashboard
      } else {
        alert("Invalid response ❌");
      }
    } catch (err) {
      console.error("❌ Login Error:", err.response ? err.response.data : err);
      alert(
        `Login failed ❌ ${
          err.response ? err.response.data.message : ""
        }`
      );
    }
  };
  

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#121212",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          background: "#1e1e1e",
          padding: "40px",
          borderRadius: "10px",
          width: "300px",
        }}
      >
        <h2 style={{ textAlign: "center" }}>Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: "10px", borderRadius: "5px", border: "none" }}
        />
        <button
          type="submit"
          style={{
            background: "#2196f3",
            border: "none",
            padding: "10px",
            borderRadius: "5px",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Login
        </button>
        <p style={{ textAlign: "center" }}>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
}
