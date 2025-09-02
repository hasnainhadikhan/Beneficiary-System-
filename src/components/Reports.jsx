import React, { useState } from "react";
import { FileText } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ✅ Main Reports Component
const Reports = ({ beneficiaries = [] }) => {
  // Sample fallback data if no beneficiaries passed
  const sampleBeneficiaries = [
    { id: 1, name: "Ali", status: "Completed" },
    { id: 2, name: "Sara", status: "In Progress" },
    { id: 3, name: "John", status: "Pending" },
    { id: 4, name: "Maria", status: "Completed" },
  ];

  const list = beneficiaries.length > 0 ? beneficiaries : sampleBeneficiaries;

  // Chart Data
  const data = [
    {
      name: "Completed",
      value: list.filter((b) => b.status === "Completed").length,
    },
    {
      name: "In Progress",
      value: list.filter((b) => b.status === "In Progress").length,
    },
    {
      name: "Pending",
      value: list.filter((b) => b.status === "Pending").length,
    },
  ];

  const COLORS = [
   
    "#C4B5FD",
    "#FCA5A5",
    "#34D399",
    "#60A5FA",];

  // Reports List
  const reports = [
    { id: 1, name: "Monthly Transactions", date: "Aug 2025", status: "Completed" },
    { id: 2, name: "Beneficiary Summary", date: "Jul 2025", status: "Completed" },
    { id: 3, name: "Pending Approvals", date: "Jul 2025", status: "In Progress" },
    { id: 4, name: "Yearly Overview", date: "2024", status: "Completed" },
  ];

  // Modal State
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <div className="ml-[220px]">
      <div className="p-6 bg-gray-900  text-gray-100">
        {/* Header */}
        <h2 className="text-2xl font-bold mb-6 flex items-center">
          <FileText className="mr-2 text-blue-400" /> Reports
        </h2>

        {/* Layout: Chart + Table */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart */}
       {/* Chart */}
<div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow flex items-center justify-center">
  <ResponsiveContainer width="100%" height={250}>
    <PieChart>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        outerRadius={80}   // ✅ smaller like your example
        label={({ percent }) => `${(percent * 100).toFixed(0)}%`}
      >
        {data.map((_, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip
        contentStyle={{
          backgroundColor: "#1F2937",
          border: "none",
          color: "#F9FAFB",
        }}
      />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</div>


          {/* Table */}
          <div className="bg-gray-800 p-6 rounded-xl shadow-md">
            <table className="w-full text-left text-gray-300">
              <thead className="bg-gray-700 text-gray-200">
                <tr>
                  <th className="p-3">#</th>
                  <th className="p-3">Report Name</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-gray-600 hover:bg-gray-700 transition"
                  >
                    <td className="p-3">{r.id}</td>
                    <td className="p-3 font-medium">{r.name}</td>
                    <td className="p-3">{r.date}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          r.status === "Completed"
                            ? "bg-green-600 text-white"
                            : "bg-yellow-600 text-black"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => setSelectedReport(r)}
                        className="px-3 py-1 bg-blue-600 rounded-md text-white text-sm hover:bg-blue-700 transition"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {selectedReport && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div className="bg-gray-800 p-6 rounded-xl w-[500px] shadow-lg relative">
              <h3 className="text-xl font-bold mb-4">{selectedReport.name}</h3>
              <p className="text-gray-400 mb-4">
                Date: {selectedReport.date} | Status: {selectedReport.status}
              </p>

              {/* Chart inside modal */}
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      dataKey="value"
                      label={({ name, percent }) =>
                        `${name} ${(percent * 100).toFixed(0)}%`
                      }
                    >
                      {data.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedReport(null)}
                className="mt-4 px-4 py-2 bg-red-600 rounded-md text-white hover:bg-red-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;
