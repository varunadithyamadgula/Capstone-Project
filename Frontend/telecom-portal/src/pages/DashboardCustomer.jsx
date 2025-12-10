import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  Wifi,
  FileText,
  LogOut,
  Menu,
  X,
  Loader2,
  User,
  Trash2,
} from "lucide-react";
import "../styles/DashboardCustomer.css";
import axios from "axios";

export default function DashboardCustomer() {
  const navigate = useNavigate();

  const [activeSection, setActiveSection] = useState("home");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [connections, setConnections] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedConnectionId, setSelectedConnectionId] = useState(null);
  const [connectionToDelete, setConnectionToDelete] = useState(null);

  const id = localStorage.getItem("id");
  const storedName = localStorage.getItem("name") || "Valued Customer";
  const [customerName, setCustomerName] = useState(storedName);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!storedName && id) {
      (async () => {
        try {
          const res = await fetch(`http://localhost:4444/customers/${id}`, {
            headers: {
              "Content-Type": "application/json",
              ...(token && { Authorization: `Bearer ${token}` }),
            },
          });
          const profile = await res.json();
          if (profile?.name) {
            setCustomerName(profile.name);
            localStorage.setItem("name", profile.name);
          }
        } catch (e) {
          console.warn("Profile fetch failed", e);
        }
      })();
    }
  }, [id, storedName, token]);

  useEffect(() => {
    if (activeSection === "home") fetchConnections();
  }, [activeSection]);

  const fetchConnections = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await fetch(
        `http://localhost:4444/connections/customer/${id}`,
        {
          headers: {
            "Content-Type": "application/json",
            ...(token && { Authorization: `Bearer ${token}` }),
          },
        }
      );
      const data = await response.json();
      setConnections(Array.isArray(data) ? data : []);
      setError("");
    } catch (error) {
      console.error("Fetch connections error:", error);
      setError("Failed to load connections.");
      setConnections([]);
    } finally {
      setLoading(false);
    }
  };

  const goToConnectionsPage = () => navigate("/connections");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const handleUnsubscribeClick = (connection) => {
    setConnectionToDelete(connection);
    setSelectedConnectionId(connection.connectionNumber);
    setShowConfirm(true);
  };

  const confirmUnsubscribe = async () => {
  if (!connectionToDelete) return;
  try {
    const res = await axios.put(
      `http://localhost:4444/connections/unsubscribe/${connectionToDelete.connectionId}`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      }
    );

    if (res.status === 200) {
      // remove unsubscribed connection from state
      setConnections((prev) =>
        prev.filter((c) => c.connectionId !== connectionToDelete.connectionId)
      );

      setSuccessMessage("Connection successfully unsubscribed.");
      setTimeout(() => setSuccessMessage(""), 3000);
    } else {
      setError("Unsubscribe failed.");
    }
  } catch (err) {
    console.error("Unsubscribe error:", err);
    setError("Failed to unsubscribe connection.");
  } finally {
    setShowConfirm(false);
    setConnectionToDelete(null);
  }
};


  const formatDate = (d) =>
    d
      ? new Date(d).toLocaleDateString("en-IN", {
          year: "numeric",
          month: "short",
          day: "numeric",
        })
      : "N/A";

  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "add-connection", label: "Add Connection", icon: Wifi },
    { id: "dunning-logs", label: "Dunning Logs", icon: FileText },
  ];

  return (
    <>
      <div className="dc-dashboard">
        <nav className="dc-navbar">
          <div className="dc-navbar-left">
            <button
              className="dc-menu-btn"
              aria-label="Toggle menu"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
            <h1 className="dc-title">Telecom Dunning & Curing Portal</h1>
          </div>

          <div className="dc-navbar-right">
            <button
              className="dc-profile-btn"
              onClick={() =>
                alert(
                  `Name: ${customerName}\nEmail: ${
                    localStorage.getItem("email") || "N/A"
                  }`
                )
              }
            >
              <User size={16} />
              <span className="dc-profile-name">{customerName}</span>
            </button>
            <button className="dc-logout-btn" onClick={handleLogout}>
              <LogOut size={14} /> Logout
            </button>
          </div>
        </nav>

        <div className="dc-main">
          <aside className={`dc-sidebar ${isSidebarOpen ? "open" : "closed"}`}>
            <ul>
              {menuItems.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <button
                    className={`dc-menu-item ${
                      activeSection === id ? "active" : ""
                    }`}
                    onClick={() => {
                      if (id === "add-connection") {
                        goToConnectionsPage();
                      } else {
                        setActiveSection(id);
                        if (id === "home") navigate("/");
                        setError("");
                        setSuccessMessage("");
                      }
                    }}
                  >
                    <Icon size={16} />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <main className="dc-content">
            {successMessage && (
              <div className="dc-alert success">{successMessage}</div>
            )}
            {error && <div className="dc-alert error">{error}</div>}

            {activeSection === "home" && (
              <section className="dc-section full-screen">
                <div className="dc-panel welcome">
                  <h2>Welcome, {customerName} 👋</h2>
                  <p className="lead">
                    Manage your connections, plans, and payments in one place.
                  </p>
                </div>

                <div className="dc-panel connections">
                  <h3>Your Connections</h3>
                  {loading ? (
                    <div className="dc-loader">
                      <Loader2 className="spin" /> Loading...
                    </div>
                  ) : connections.length === 0 ? (
                    <div className="dc-empty">
                      <Wifi size={48} />
                      <p>No active connections yet.</p>
                      <button
                        className="dc-primary-btn"
                        onClick={goToConnectionsPage}
                      >
                        Add Your First Connection
                      </button>
                    </div>
                  ) : (
                    <div className="connections-container">
                      {connections.map((c) => (
                        <div key={c.connectionId} className="dc-card">
                          <h4>{c.plan?.planName || "Plan"}</h4>
                          <p className="muted">{c.connectionNumber}</p>
                          <div className="dc-card-details">
                            <p>
                              <strong>Status:</strong> {c.status}
                            </p>
                            <p>
                              <strong>Outstanding:</strong> ₹
                              {c.outstandingAmount}
                            </p>
                            <p>
                              <strong>Activated:</strong>{" "}
                              {formatDate(c.activationDate)}
                            </p>
                          </div>
                          <button
                            className="dc-danger-btn"
                            onClick={() => handleUnsubscribeClick(c)}
                          >
                            <Trash2 size={14} /> Unsubscribe
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            )}
          </main>
        </div>
      </div>

     {showConfirm && (
  <div className="unsubscribe-overlay">
    <div className="unsubscribe-box">
      <h3>
        Are you sure you want to remove connection <br />
        <strong className="text-blue-600">{selectedConnectionId}</strong>?
      </h3>
      <div className="unsubscribe-buttons">
        <button className="yes" onClick={confirmUnsubscribe}>
          Yes, Remove
        </button>
        <button className="no" onClick={() => setShowConfirm(false)}>
          Cancel
        </button>
      </div>
    </div>
  </div>
)}
    </>
  );
}
