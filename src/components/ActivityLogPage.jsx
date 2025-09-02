// src/pages/ActivityLogPage.jsx
import React, { useState } from "react";
import { List } from "lucide-react";

const ActivityLogPage = () => {
  const [logs] = useState([
    { id: 1, action: "Scanned token", time: "2025-08-23 10:15 AM" },
    { id: 2, action: "Logged in", time: "2025-08-22 09:45 AM" },
    { id: 3, action: "Updated profile", time: "2025-08-21 02:30 PM" },
  ]);

  return (
    <div className="ml-[250px] p-6 bg-gray-900 min-h-screen text-gray-100">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <List className="mr-2 text-green-400" /> Activity Log
      </h2>

      <div className="bg-gray-800 rounded-xl p-6">
        <table className="w-full text-sm text-gray-300">
          <thead className="bg-gray-700">
            <tr>
              <th className="p-3">#</th>
              <th className="p-3">Action</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="border-b border-gray-700">
                <td className="p-3">{log.id}</td>
                <td className="p-3">{log.action}</td>
                <td className="p-3">{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityLogPage;
