import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout";
import { registerCustomer } from "../services/authService";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    billingType: "PREPAID",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    try {
      await registerCustomer({
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        billingType: form.billingType,
      });
      setSuccess("You're successfully registered! Redirecting to login...");
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      setError("Error during registration. Try again.");
    }
  };

  return (
    <AuthLayout>
      <h2>Customer Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} required />
        <select name="billingType" value={form.billingType} onChange={handleChange} style={{marginBottom: '10px'}}>
          <option value="PREPAID">PREPAID</option>
          <option value="POSTPAID">POSTPAID</option>
        </select>
        <button type="submit">Register</button>
      </form>
      {success && <div className="alert-success">{success}</div>}
      {error && <div className="alert-danger">{error}</div>}
      <p>
        Already have an account?{" "}
        <a onClick={() => navigate("/login")}>
          Go to Login
        </a>
      </p>
    </AuthLayout>
  );
}
