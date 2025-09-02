// src/BeneficiaryManagementApp.jsx
import React, { useState, useEffect } from "react";
import LoginComponent from "./LoginComponent";
import Dashboard from "./Dashboard";
import Registration from "./Registration";
import TokenScanner from "./TokenScanner";
import Beneficiaries from "./BeneficiaryList";
import Sidebar from "./Sidebar";
import History from "./History";
import Reports from "./Reports";
import SettingsPage from "./SettingsPage";
import Announcements from "./Announcements";
import ProfilePage from "./ProfilePage";
import NotificationsPage from "./NotificationsPage";
import ActivityLogPage from "./ActivityLogPage";
import { toast } from "react-toastify";

// 🔹 Mock Beneficiary Data (only for first-time run)
const mockBeneficiaries = [
  {
    id: 1,
    cnic: "12345-6789012-3",
    name: "Ahmed Ali",
    phone: "+92-300-1234567",
    address: "Block A, Gulshan-e-Iqbal, Karachi",
    purpose: "Financial Aid",
    department: "Finance",
    status: "In Progress",
    token: "FIN-001",
    createdAt: "2025-08-16T10:30:00Z",
    remarks: "Initial assessment completed",
    isMock: true,
  },
  {
    id: 2,
    cnic: "54321-0987654-1",
    name: "Fatima Khan",
    phone: "+92-321-9876543",
    address: "Nazimabad Block 3, Karachi",
    purpose: "Medical Assistance",
    department: "Medical",
    status: "Completed",
    token: "MED-002",
    createdAt: "2025-08-16T09:15:00Z",
    remarks: "Medicine provided, follow-up scheduled",
    isMock: true,
  },
];

const BeneficiaryManagementApp = () => {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // ✅ Announcements State
  const [announcements] = useState(
    JSON.parse(localStorage.getItem("announcements")) || []
  );

  // 🔹 Restore from localStorage (user + beneficiaries + notifications)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedBeneficiaries = localStorage.getItem("beneficiaries");
    const storedNotifications = localStorage.getItem("notifications");

    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (err) {
        console.error("Failed to parse stored user:", err);
      }
    }

    if (storedBeneficiaries && storedBeneficiaries !== "[]") {
      // load saved beneficiaries
      setBeneficiaries(JSON.parse(storedBeneficiaries));
    } else {
      // first-time run → seed mock
      setBeneficiaries(mockBeneficiaries);
      localStorage.setItem("beneficiaries", JSON.stringify(mockBeneficiaries));
    }

    if (storedNotifications) {
      setNotifications(JSON.parse(storedNotifications));
    }
  }, []);

  // ✅ Sync with localStorage whenever data changes
  useEffect(() => {
    if (beneficiaries.length > 0) {
      localStorage.setItem("beneficiaries", JSON.stringify(beneficiaries));
    }
  }, [beneficiaries]);

  useEffect(() => {
    localStorage.setItem("notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("announcements", JSON.stringify(announcements));
  }, [announcements]);

  // 🔹 Login
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // 🔹 Logout
  const handleLogout = () => {
    setUser(null);
    setActiveTab("dashboard");
    localStorage.removeItem("user");
  };

  // 🔹 Register Beneficiary
  const handleRegister = (newBeneficiary) => {
    setBeneficiaries((prev) => {
      // remove mock data once real users are added
      const cleaned = prev.filter((b) => !b.isMock);
      const updated = [
        ...cleaned,
        { ...newBeneficiary, id: Date.now(), createdAt: new Date().toISOString() },
      ];
      localStorage.setItem("beneficiaries", JSON.stringify(updated));
      return updated;
    });

    addNotification(`New beneficiary "${newBeneficiary.name}" registered.`);
    setActiveTab("dashboard");
  };

  // 🔹 Update Status
  const handleUpdateStatus = (id, newStatus) => {
    const updated = beneficiaries.map((b) =>
      b.id === id ? { ...b, status: newStatus } : b
    );
    setBeneficiaries(updated);

    const beneficiary = beneficiaries.find((b) => b.id === id);
    addNotification(`Status updated for ${beneficiary?.name}: ${newStatus}`);
  };

  // 🔹 Edit Beneficiary
  const handleEdit = (updatedBeneficiary) => {
    const updated = beneficiaries.map((b) =>
      b.id === updatedBeneficiary.id ? updatedBeneficiary : b
    );
    setBeneficiaries(updated);
    addNotification(`Beneficiary "${updatedBeneficiary.name}" was edited.`);
  };

  // 🔹 Delete Beneficiary
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this beneficiary?")) {
      const beneficiary = beneficiaries.find((b) => b.id === id);
      const updated = beneficiaries.filter((b) => b.id !== id);
      setBeneficiaries(updated);
      addNotification(`Beneficiary "${beneficiary?.name}" was deleted.`);
    }
  };

  // 🔹 Update User Profile
  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
    addNotification(`Profile updated for ${updatedUser.name}`);
  };

  // ✅ Notifications
  const addNotification = (text) => {
    const newNotification = { id: Date.now(), text, read: false };
    setNotifications((prev) => [newNotification, ...prev]);
    toast.info(text); // popup
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast.success("Notification marked as read");
  };

  // 🔹 Show login screen if no user
  if (!user) {
    return <LoginComponent onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Sidebar */}
      <Sidebar
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        logout={handleLogout}
      />

      {/* Page Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === "dashboard" && (
          <Dashboard
            setActiveTab={setActiveTab}
            beneficiaries={beneficiaries}
            user={user}
            announcements={announcements}
            notifications={notifications}
            markNotificationRead={markNotificationRead}
            onLogout={handleLogout}
          />
        )}
        {activeTab === "registration" && (
          <Registration onRegister={handleRegister} />
        )}
        {activeTab === "list" && (
          <Beneficiaries
            beneficiaries={beneficiaries}
            onUpdateStatus={handleUpdateStatus}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        {activeTab === "scanner" && (
          <TokenScanner
            beneficiaries={beneficiaries}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
        {activeTab === "history" && <History beneficiaries={beneficiaries} />}
        {activeTab === "profile" && (
          <ProfilePage user={user} onProfileUpdate={handleProfileUpdate} />
        )}
        {activeTab === "notifications" && (
          <NotificationsPage
            notifications={notifications}
            markNotificationRead={markNotificationRead}
            addNotification={addNotification}
          />
        )}
        {activeTab === "activity" && <ActivityLogPage />}
        {activeTab === "reports" && <Reports />}
        {activeTab === "settings" && <SettingsPage />}
        {activeTab === "announcements" && <Announcements />}
      </div>
    </div>
  );
};

export default BeneficiaryManagementApp;
