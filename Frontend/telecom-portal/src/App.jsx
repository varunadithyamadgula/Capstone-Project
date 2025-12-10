import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import DashboardCustomer from "./pages/DashboardCustomer";
import DashboardAdmin from "./pages/DashboardAdmin";
import Connection from "./pages/Connection";
import PaymentPage from "./pages/PaymentPage"; // 👈 you'll create this
import BillsPage from "./pages/BillsPage";

<Route path="/bills/:billId" element={<BillsPage />} />

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ✅ Customer routes */}
        <Route path="/dashboard/customer" element={<DashboardCustomer />} />
        <Route path="/connections" element={<Connection />} />

        {/* ✅ Admin route */}
        <Route path="/dashboard/admin" element={<DashboardAdmin />} />

        {/* ✅ Payment route for prepaid bills */}
        <Route path="/payments/pay/:billId" element={<PaymentPage />} />
        <Route path="/bills/:billId" element={<BillsPage />} />

        {/* Optional: 404 fallback */}
        <Route path="*" element={<h2 style={{ textAlign: "center", marginTop: "50px" }}>404 – Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
