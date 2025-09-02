// src/pages/NotificationsPage.jsx
import React, { useState } from "react";
import { Bell } from "lucide-react";
import { toast } from "react-toastify";

const NotificationsPage = ({ notifications, markNotificationRead, addNotification }) => {
  const [newText, setNewText] = useState("");

  const handleAdd = () => {
    if (!newText.trim()) return toast.error("Enter notification text");
    addNotification(newText);
    toast.success("✅ Notification added!");
    setNewText("");
  };

  return (
    <div className="ml-[250px] p-6 bg-gray-900 min-h-screen text-gray-100">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <Bell className="mr-2 text-yellow-400" /> Notifications
      </h2>

      {/* Add New Notification */}
      <div className="flex space-x-2 mb-6">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Enter notification text..."
          className="flex-1 px-3 py-2 rounded bg-gray-800 text-white"
        />
        <button
          onClick={handleAdd}
          className="px-4 py-2 bg-blue-600 rounded text-white"
        >
          Add
        </button>
      </div>

      {/* List of Notifications */}
      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-lg ${
              n.read ? "bg-gray-700 text-gray-400" : "bg-gray-800 text-white"
            } flex justify-between`}
          >
            <span>{n.text}</span>
            {!n.read && (
              <button
                onClick={() => {
                  markNotificationRead(n.id);
                  toast.info("Marked as read");
                }}
                className="px-3 py-1 bg-blue-600 rounded text-sm"
              >
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
