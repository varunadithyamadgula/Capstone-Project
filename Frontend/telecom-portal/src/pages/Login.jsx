import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { login } from "../services/authService";
import "../styles/AuthLayout.css";

export default function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer"); // ✅ lowercase default
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // ✅ Reset form fields when role changes (Customer ↔ Admin)
  useEffect(() => {
    setIdentifier("");
    setPassword("");
    setError("");
    setSuccess("");
  }, [role]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      const result = await login(identifier, password, role);

      if (result.token) {
  localStorage.setItem("token", result.token);

  // save role (lowercase) so routing checks succeed
  const normalizedRole = role.toLowerCase();
  localStorage.setItem("role", normalizedRole);

  // IMPORTANT: save name and id returned by backend so dashboard can show them
  // Backend should return { token, role, name, customerId } (or email)
  if (result.name) {
    localStorage.setItem("name", result.name);
  }
  if (result.id) {
    localStorage.setItem("customerId", result.id);
  }

  setSuccess("✅ Login Successful! Redirecting...");
  setTimeout(() => {
    if (normalizedRole === "admin") navigate("/dashboard/admin");
    else navigate("/dashboard/customer");
  }, 700);
} else {
        setError("❌ Invalid email/username or password. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("❌ Invalid email/username or password. Please try again.");
    }
  };

  return (
    <AuthLayout>
      <div className="auth-container">
        <h2>Sign In</h2>

        <form onSubmit={handleLogin}>
          {/* ✅ Change input based on role */}
          {role === "admin" ? (
            <input
              type="text"
              placeholder="Username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          ) : (
            <input
              type="email"
              placeholder="Email"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              required
            />
          )}

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* ✅ Accessible label for screen readers */}
          <label htmlFor="role" className="sr-only">
            Select Role
          </label>
          <select
            id="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>

          <button type="submit">Login</button>
        </form>

        {success && <div className="alert-success">{success}</div>}
        {error && <div className="alert-danger">{error}</div>}

        <p>
          New Customer?{" "}
          <a onClick={() => navigate("/signup")}>Create an account</a>
        </p>
      </div>
    </AuthLayout>
  );
}
