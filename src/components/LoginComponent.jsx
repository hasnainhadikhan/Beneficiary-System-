import React, { useState, useEffect } from "react";
import { Users } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LoginComponent = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // 🔹 Mock Users (for demo)
  const mockUsers = [
    {
      id: 1,
      name: "Admin User",
      email: "admin@saylani.org",
      password: "admin123",
      role: "admin",
    },
    {
      id: 2,
      name: "Staff Member",
      email: "staff@saylani.org",
      password: "staff123",
      role: "staff",
    },
    {
      id: 3,
      name: "Viewer User",
      email: "viewer@saylani.org",
      password: "viewer123",
      role: "viewer",
    },
  ];

  // 🔹 Redirect if already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      navigate("/"); // redirect to main app
    }
  }, [navigate]);

  const handleLogin = () => {
    const foundUser = mockUsers.find(
      (u) =>
        u.email === credentials.email && u.password === credentials.password
    );

    if (foundUser) {
      // ✅ Save user in localStorage
      localStorage.setItem("user", JSON.stringify(foundUser));
      onLogin(foundUser);
      navigate("/");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-900">
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-300">
        {/* Logo + Title */}
        <div className="text-center mb-8">
          <div className="bg-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
            <Users className="text-white text-2xl" />
          </div>
          <h1 className="text-2xl font-bold text-gray-100">Saylani Welfare</h1>
          <p className="text-gray-100">Beneficiary Management System</p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {error && <p className="text-red-500 text-sm">{error}</p>}

          <div>
            <label className="block text-sm font-medium text-gray-100 mb-1">
              Email
            </label>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              className="w-full px-3 py-2 text-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-100 mb-1">
              Password
            </label>
            <input
              type="password"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              className="w-full px-3 py-2 border text-white border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your password"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 shadow-md transition duration-200"
          >
            Login
          </button>
        </div>

        {/* Demo Info */}
        <div className="mt-6 text-center text-sm text-gray-100">
          <p className="mb-1">💡 Demo Accounts:</p>
          <p>Admin → <b>admin@saylani.org</b> / <b>admin123</b></p>
          <p>Staff → <b>staff@saylani.org</b> / <b>staff123</b></p>
          <p>Viewer → <b>viewer@saylani.org</b> / <b>viewer123</b></p>
        </div>
      </div>
    </div>
  );
};

export default LoginComponent;
