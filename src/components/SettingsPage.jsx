import React, { useState } from "react";
import { Settings as SettingsIcon, User, Lock, Bell, Moon, Shield } from "lucide-react";

const SettingsPage = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="p-6 ml-[240px] bg-gray-900 min-h-screen text-gray-100">
      {/* Header */}
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <SettingsIcon className="mr-2 text-purple-400" /> Settings
      </h2>

      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold flex items-center mb-4">
            <User className="mr-2 text-blue-400" /> Profile Settings
          </h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
            />
            <button className="px-4 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition">
              Save Profile
            </button>
          </form>
        </div>

        {/* Theme Settings */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <Moon className="mr-2 text-yellow-400" /> Theme
          </h3>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2 rounded-md transition ${
              darkMode ? "bg-purple-600 hover:bg-purple-700" : "bg-gray-600 hover:bg-gray-700"
            }`}
          >
            {darkMode ? "Dark Mode" : "Light Mode"}
          </button>
        </div>

        {/* Notifications */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center">
            <Bell className="mr-2 text-green-400" /> Notifications
          </h3>
          <label className="inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              className="sr-only"
            />
            <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-checked:bg-green-500 relative">
              <div
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-md transform transition ${
                  notifications ? "translate-x-5" : ""
                }`}
              ></div>
            </div>
          </label>
        </div>

        {/* Password & Security */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold flex items-center mb-4">
            <Lock className="mr-2 text-red-400" /> Password & Security
          </h3>
          <form className="space-y-4">
            <input
              type="password"
              placeholder="Current Password"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
            />
            <input
              type="password"
              placeholder="New Password"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="w-full p-2 rounded bg-gray-700 border border-gray-600 text-gray-100"
            />
            <button className="px-4 py-2 bg-red-600 rounded-md hover:bg-red-700 transition">
              Update Password
            </button>
          </form>
        </div>

        {/* Security Options */}
        <div className="bg-gray-800 p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold flex items-center mb-4">
            <Shield className="mr-2 text-indigo-400" /> Security Options
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>🔒 Enable 2FA (Two-Factor Authentication)</li>
            <li>🛡️ Login Alerts via Email/SMS</li>
            <li>📍 Manage Active Sessions</li>
          </ul>
          <button className="mt-4 px-4 py-2 bg-indigo-600 rounded-md hover:bg-indigo-700 transition">
            Manage Security
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
