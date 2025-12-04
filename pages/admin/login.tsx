"use client";
import { useState } from "react";
import { useRouter } from "next/router";

export default function AdminLogin() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // 🔥 Contoh login sederhana (tanpa backend)
    if (formData.email === "admin@gmail.com" && formData.password === "admin123") {
      // Simpan session
      localStorage.setItem("adminLogin", "true");
      setTimeout(() => {
        window.location.href = "/admin/dashboard";
        }, 300);

    } else {
      setError("Email atau password salah!");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          background: "#d9d9d9",
          padding: "40px 50px",
          borderRadius: "30px",
          width: "450px",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "28px", marginBottom: "25px" }}>Admin Login</h2>

        {error && (
          <p style={{ color: "red", marginBottom: "15px" }}>{error}</p>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <label style={{ display: "block", textAlign: "left", marginBottom: "6px" }}>
            Email
          </label>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            style={inputStyle}
            required
          />

          {/* Password */}
          <label style={{ display: "block", textAlign: "left", marginTop: "15px", marginBottom: "6px" }}>
            Password
          </label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            style={inputStyle}
            autoComplete="new-password" 
            required
          />

          {/* Button */}
          <button
            type="submit"
            style={{
              marginTop: "25px",
              width: "100%",
              padding: "12px",
              fontSize: "18px",
              background: "#4c5cff",
              color: "#ffffff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  background: "white",
  border: "1px solid #ccc",
  borderRadius: "5px",
};
