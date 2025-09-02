import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Loader from "./components/Loader";
import BeneficiaryManagementApp from "./components/BeneficiaryManagementApp";
import LoginComponent from "./components/LoginComponent";

function App() {
  const [loading, setLoading] = useState(true);
  const storedUser = localStorage.getItem("user");

  useEffect(() => {
    // Fake delay for loader (you can replace with real auth/api check)
    const timer = setTimeout(() => setLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />; // ⏳ Show loader before app

  return (
    <Router>
      <Routes>
        {/* Public Login → redirect if already logged in */}
        <Route
          path="/login"
          element={
            storedUser ? <Navigate to="/" replace /> : <LoginComponent />
          }
        />

        {/* Protected Main App */}
        <Route path="/*" element={<BeneficiaryManagementApp />} />
      </Routes>
    </Router>
  );
}

export default App;
