import React from "react";
import "../styles/AuthLayout.css";


import telecomBg from "../assets/image-gen.png";

export default function AuthLayout({ children }) {
  return (
    <div className="auth-background" style={{
      backgroundImage: `url(${telecomBg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      minHeight: "100vh",
      minWidth: "100vw",
      position: "relative"
    }}>
      <div className="auth-header">
        <h1 style={{fontWeight: 700, fontSize: "2.8rem", color: "#fff", textShadow: "2px 2px 8px #000"}}>Telecom Dunning&Curing Portal</h1>
      </div>
      <div className="auth-container">{children}</div>
    </div>
  );
}
