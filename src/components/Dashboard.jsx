// src/pages/Dashboard.jsx
import React from "react";
import { useEffect } from "react";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  UserPlus,
  RefreshCw,
  Clock,
  LogOut,
  Eye,
  Plus,
  FileText,
  Settings,
  Bell,
  Award,
} from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Dashboard = ({ beneficiaries, user, onLogout, setActiveTab , announcements  , notifications = [],  markNotificationRead,  }) => {
  // 🔹 Show toast for all unread notifications on load/update
  useEffect(() => {
    const unread = notifications.filter((n) => !n.read);
    unread.forEach((n) => {
      toast.info(`🔔 ${n.text}`, {
        position: "top-right",
        autoClose: 3000,
      });
    });
  }, [notifications]);
    // ✅ Metrics
  const total = beneficiaries.length;
  const newBeneficiaries = beneficiaries.filter((b) => b.isNew).length;
  const returning = total - newBeneficiaries;
  const pending = beneficiaries.filter((b) => b.status === "Pending").length;

  // ✅ Department Activity Data
  const deptActivity = beneficiaries.reduce((acc, b) => {
    acc[b.department] = (acc[b.department] || 0) + 1;
    return acc;
  }, {});
  const pieData = Object.keys(deptActivity).map((d) => ({
    name: d,
    value: deptActivity[d],
  }));

  // ✅ Bar Chart Data
  const barData = beneficiaries.map((b) => ({
    name: b.name,
    status: b.status === "Completed" ? 1 : 0,
  }));

  // ✅ Recent Beneficiaries
  const recent = [...beneficiaries].slice(-5).reverse();

  // ✅ Leaderboard (top departments)
  const topDepartments = Object.entries(deptActivity)
    .map(([dept, count]) => ({ dept, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  // ✅ Recent Activity Timeline
  const activities = [
    { id: 1, text: "New beneficiary registered", time: "2m ago" },
    { id: 2, text: "Report generated", time: "10m ago" },
    { id: 3, text: "Admin updated settings", time: "1h ago" },
    { id: 4, text: "Beneficiary approved", time: "2h ago" },
  ];

  // ✅ Colors
  const pastelColors = [
    "#6EE7B7",
    "#93C5FD",
    "#F9A8D4",
    "#FCD34D",
    "#C4B5FD",
    "#FCA5A5",
    "#34D399",
    "#60A5FA",
  ];

  return (
    
    <div className="p-3 ml-[250px] mt-[-10px]  sm:p-4  md:p-6 min-h-screen bg-gray-900 text-gray-100 ">
      {/* ✅ Top bar */}
      <div className="sticky top-0 z-30  bg-gray-800/90 backdrop-blur-md flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 px-4 py-3 shadow rounded-xl mb-6">
        <h1 className="text-xl sm:text-2xl font-extrabold text-cyan-400">📊 Dashboard</h1>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <div className="text-left sm:text-right">
            <p className="text-sm font-medium text-gray-200">{user?.name}</p>
            <p className="text-xs text-gray-400">{user?.role}</p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-red-400 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 transition-all shadow text-sm sm:text-base"
          >
            <LogOut className="w-4 h-4 text-white" />
            <span className="text-white font-semibold">Logout</span>
          </button>
        </div>
      </div>

  

      {/* ✅ Quick Actions + Profile Sidebar */}
    
<div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
  {/* Profile Card */}
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-gray-800 p-4 rounded-xl shadow-lg col-span-1 flex flex-col items-center"
  >
    {user?.avatar ? (
      // ✅ Show profile image if available
      <img
        src={user.avatar}
        alt={user.name}
        className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500"
      />
    ) : (
      // 🔁 Fallback: initial letter in a styled circle
      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-xl font-bold text-white">
        {user?.name?.charAt(0)}
      </div>
    )}

    <h2 className="mt-3 text-lg font-semibold text-white">{user?.name}</h2>
    <p className="text-sm text-gray-400">{user?.role || "User"}</p>
    <p className="text-xs text-gray-500 mt-1">Active since 2025</p>
  </motion.div>


        {/* Quick Actions */}
  <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-800 p-4 rounded-xl shadow-lg col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          { label: "Add Beneficiary", icon: <Plus />, color: "from-green-500 to-green-700", tab: "registration" },
          { label: "View Reports", icon: <FileText />, color: "from-blue-500 to-blue-700", tab: "reports" },
          { label: "Announcements", icon: <Bell />, color: "from-yellow-500 to-orange-700", tab: "announcements" },
          { label: "Settings", icon: <Settings />, color: "from-purple-500 to-purple-700", tab: "settings" },
        ].map((a, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(a.tab)}   // ✅ Now switches tab
            className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl bg-gradient-to-r ${a.color} hover:opacity-90 transition-all text-white font-medium text-xs sm:text-sm`}
          >
            {a.icon}
            <span className="mt-2">{a.label}</span>
          </button>
        ))}
      </motion.div>
      </div>

      {/* ✅ Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-6">
        {[
          { title: "Total Visitors", value: total, color: "text-cyan-400", icon: <Users className="h-6 w-6 sm:h-8 sm:w-8 text-cyan-400" /> },
          { title: "New", value: newBeneficiaries, color: "text-green-400", icon: <UserPlus className="h-6 w-6 sm:h-8 sm:w-8 text-green-400" /> },
          { title: "Returning", value: returning, color: "text-yellow-400", icon: <RefreshCw className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-400" /> },
          { title: "Pending", value: pending, color: "text-red-400", icon: <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-red-400" /> },
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="bg-gray-800 p-4 sm:p-6 shadow-lg rounded-xl sm:rounded-2xl flex items-center justify-between hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div>
              <h2 className="text-xs sm:text-sm text-gray-400">{item.title}</h2>
              <p className={`text-xl sm:text-3xl font-extrabold ${item.color}`}>{item.value}</p>
            </div>
            <div className="bg-gray-900 p-2 sm:p-3 rounded-lg sm:rounded-xl shadow">
              {item.icon}
            </div>
          </motion.div>
        ))}
      </div>

      {/* ✅ Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Bar Chart */}
        <motion.div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow">
          <h2 className="text-base sm:text-lg font-semibold mb-4 text-gray-200">Daily Activity</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#F9FAFB" }} />
              <Legend />
              <Bar dataKey="status">
                {barData.map((_, i) => <Cell key={i} fill={pastelColors[i % pastelColors.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow">
          <h2 className="text-base sm:text-lg font-semibold mb-4 text-gray-200">Department Contribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label={({ percent }) => `${(percent * 100).toFixed(0)}%`}>
                {pieData.map((_, i) => <Cell key={i} fill={pastelColors[i % pastelColors.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: "#1F2937", border: "none", color: "#F9FAFB" }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* ✅ Leaderboard + Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Leaderboard */}
        <motion.div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow">
          <h2 className="text-base sm:text-lg font-semibold mb-4 text-gray-200">🏆 Top Departments</h2>
          <ul className="space-y-3">
            {topDepartments.map((d, i) => (
              <li key={i} className="flex items-center justify-between bg-gray-900 px-3 py-2 rounded-lg">
                <div className="flex items-center gap-3">
                  <Award className="text-yellow-400 w-5 h-5" />
                  <span className="text-gray-200">{d.dept}</span>
                </div>
                <span className="font-bold text-cyan-400">{d.count}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Activity Timeline */}
        <motion.div className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow">
          <h2 className="text-base sm:text-lg font-semibold mb-4 text-gray-200">📌 Recent Activity</h2>
          <ul className="space-y-3">
            {activities.map((a) => (
              <li key={a.id} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2"></div>
                <div>
                  <p className="text-gray-300 text-sm">{a.text}</p>
                  <span className="text-xs text-gray-500">{a.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

   {/* ✅ Recent Beneficiaries */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        className="bg-gray-800 p-4 sm:p-6 shadow-lg rounded-xl sm:rounded-2xl"
      >
        <h2 className="text-lg sm:text-xl font-bold text-gray-200 mb-4 flex items-center">
          📋 Recent Beneficiaries
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse rounded-lg overflow-hidden text-xs sm:text-sm">
            <thead>
              <tr className="bg-gray-700 text-gray-300 text-xs sm:text-sm uppercase tracking-wide">
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Name</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">CNIC</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">
                  Department
                </th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Status</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Token</th>
                <th className="px-2 sm:px-4 py-2 sm:py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="text-gray-300">
              {recent.map((b, i) => (
                <motion.tr
                  key={i}
                  whileHover={{
                    scale: 1.01,
                    backgroundColor: "#374151",
                  }}
                  className="border-b border-gray-700 last:border-0"
                >
                  <td className="px-2 sm:px-4 py-2 sm:py-3 flex items-center gap-2">
                    <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white flex items-center justify-center font-bold text-xs sm:text-sm">
                      {b.name.charAt(0)}
                    </span>
                    {b.name}
                  </td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3">{b.cnic}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3">{b.department}</td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3">
                    <span
                      className={`px-2 py-1 rounded-full text-[10px] sm:text-xs font-semibold shadow-sm
                        ${
                          b.status === "Completed"
                            ? "bg-green-900 text-green-300"
                            : b.status === "In Progress"
                            ? "bg-yellow-900 text-yellow-300"
                            : "bg-gray-700 text-gray-300"
                        }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3 font-mono text-cyan-400">
                    {b.token}
                  </td>
                  <td className="px-2 sm:px-4 py-2 sm:py-3">
                    <button className="p-1 sm:p-2 rounded-full hover:bg-gray-700">
                      <Eye className="w-4 h-4 text-cyan-400" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
          {/* ✅ Notifications Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-800 p-4 mt-7 rounded-xl shadow-lg col-span-2 mb-6"
      >
        <h2 className="text-xl font-bold mb-3 text-white">
          🔔 Recent Notifications
        </h2>

        {notifications && notifications.length > 0 ? (
          <ul className="space-y-3">
            {notifications.slice(0, 3).map((n) => (
              <li
                key={n.id}
                className={`p-3 rounded-lg flex justify-between ${
                  n.read ? "bg-gray-700 text-gray-400" : "bg-gray-900 text-white"
                }`}
              >
                <span>{n.text}</span>
                {!n.read && (
                  <button
                    onClick={() => {
                      markNotificationRead(n.id);
                      toast.success("✅ Notification marked as read", {
                        position: "top-right",
                        autoClose: 2000,
                      });
                    }}
                    className="px-3 py-1 bg-blue-600 rounded text-sm"
                  >
                    Mark Read
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-400">No notifications yet.</p>
        )}
      </motion.div>
      {/* ✅ Announcements Section */}
      <div className="h-6"></div> 
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="bg-gray-800 p-4 rounded-xl shadow-lg col-span-2 mb-6"
>
  <h2 className="text-xl font-bold mb-3 text-white">📢 Latest Announcements</h2>
  {announcements && announcements.length > 0 ? (
    <ul className="space-y-3">
      {announcements.slice(0, 3).map((a) => (
        <li key={a.id} className="border-b ml-5 border-gray-700 pb-2">
          <h4 className="font-semibold text-xl text-blue-400">{a.title}</h4>
          <p className="text-gray-300 text-sm">{a.message}</p>
        </li>
      ))}
    </ul>
  ) : (
    <p className="text-gray-400">No announcements yet.</p>
  )}
</motion.div>

      {/* Footer */}
  <footer className="ml-[0px] bg-gray-800 border rounded-xl border-gray-700 text-gray-400 mt-8">
      <div className="max-w-screen-xl mx-auto p-6 md:flex md:items-center md:justify-between">
        
        {/* Links */}
        <ul className="flex flex-wrap items-center mb-6 text-sm font-medium sm:mb-0">
          <li>
            <a href="#" className="hover:underline me-4 md:me-6">Terms & Conditions</a>
          </li>
          <li>
            <a href="#" className="hover:underline me-4 md:me-6">Privacy Policy</a>
          </li>
          <li>
            <a href="#" className="hover:underline me-4 md:me-6">Licensing</a>
          </li>
          <li>
            <a href="#" className="hover:underline me-4 md:me-6">Cookie Policy</a>
          </li>
          <li>
            <a href="#" className="hover:underline">Contact</a>
          </li>
        </ul>

        {/* Copyright + Socials */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6">
      
          {/* Social Icons */}
          <div className="flex gap-4 text-gray-400">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-blue-500">
              <Facebook size={20} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-pink-500">
              <Instagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-sky-400">
              <Twitter size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-blue-400">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
    <div className="mt-5 text-center">
    <span className="text-lg sm:text-center sm:mb-0">
            © 2019–2025 <a href="https://flowbite.com" className=" hover:underline">Saylani.com</a>. All rights reserved.
          </span>
</div>
    </div>
    
  );
};

export default Dashboard;
