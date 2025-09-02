// src/pages/TokenScanner.jsx
import React, { useMemo, useState, useEffect } from "react";
import { QrCode, RefreshCw, Copy } from "lucide-react";
import { toast } from "react-toastify";

export default function TokenScanner({ beneficiaries, onUpdateStatus }) {
  const [token, setToken] = useState("");
  const [found, setFound] = useState(null);
  const [history, setHistory] = useState([]);

  // ✅ Index beneficiaries by token
  const indexByToken = useMemo(() => {
    const map = new Map();
    beneficiaries.forEach((b) =>
      map.set((b.token || "").trim().toUpperCase(), b)
    );
    return map;
  }, [beneficiaries]);

  // ✅ Load scan history
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("scanHistory")) || [];
    setHistory(saved);
  }, []);

  // ✅ Save scan history
  const saveHistory = (newItem) => {
    const updated = [newItem, ...history].slice(0, 5); // last 5 only
    setHistory(updated);
    localStorage.setItem("scanHistory", JSON.stringify(updated));
  };

  const search = () => {
    const hit = indexByToken.get(token.trim().toUpperCase());
    if (hit) {
      setFound(hit);
      toast.success(`✅ Found: ${hit.name}`, { position: "top-right" });
      saveHistory({ token: hit.token, name: hit.name, time: new Date().toLocaleString() });
    } else {
      setFound(null);
      toast.error("❌ No beneficiary found");
    }
  };

  const copyToken = () => {
    navigator.clipboard.writeText(found?.token || "");
    toast.info("📋 Token copied!");
  };

  return (
    <div className="space-y-4 ml-[250px]">
      <h1 className="text-2xl font-bold text-gray-100">Token Scanner</h1>

      {/* Search Input */}
      <div className="bg-gray-800 p-4 rounded-lg border shadow-sm">
        <div className="flex gap-3 items-center">
          <QrCode className="w-6 h-6 text-gray-100" />
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && search()}
            placeholder="Enter token e.g. FIN-12345"
            className="flex-1 px-3 py-2 text-white border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            onClick={search}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Scan
          </button>
          <button
            onClick={() => {
              setToken("");
              setFound(null);
            }}
            className="px-3 py-2 rounded-lg bg-gray-200"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Found Result */}
      {found && (
        <div className="bg-gray-800 p-5 rounded-xl border shadow-sm">
          <h3 className="text-2xl text-white font-semibold mb-2">
            Beneficiary Details
          </h3>
          <div className="grid sm:grid-cols-2 gap-3 text-sm">
            <p className="text-white">
              <span className="text-gray-400">Name:</span> {found.name}
            </p>
            <p className="text-white">
              <span className="text-gray-400">CNIC:</span> {found.cnic}
            </p>
            <p className="text-white">
              <span className="text-gray-400">Phone:</span> {found.phone}
            </p>
            <p className="text-white">
              <span className="text-gray-400">Department:</span>{" "}
              {found.department}
            </p>
            <p className="text-white">
              <span className="text-gray-400">Purpose:</span> {found.purpose}
            </p>
            <p className="text-white flex items-center gap-2">
              <span className="text-gray-400">Token:</span> {found.token}
              <Copy
                onClick={copyToken}
                className="w-4 h-4 cursor-pointer text-blue-400"
              />
            </p>
            <p className="text-white">
              <span className="text-gray-400">Status:</span>{" "}
              <span
                className={`px-2 py-1 rounded text-xs font-bold ${
                  found.status === "Completed"
                    ? "bg-green-600"
                    : "bg-yellow-500 text-black"
                }`}
              >
                {found.status}
              </span>
            </p>
          </div>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() =>
                onUpdateStatus(
                  found.id,
                  found.status === "In Progress" ? "Completed" : "In Progress"
                )
              }
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              {found.status === "In Progress" ? "Mark Completed" : "Reopen"}
            </button>
          </div>
        </div>
      )}

      {/* Scan History */}
      <div className="bg-gray-800 p-5 rounded-lg">
        <h3 className="text-lg font-semibold text-white mb-2">📜 Scan History</h3>
        {history.length === 0 ? (
          <p className="text-gray-400 text-sm">No scans yet</p>
        ) : (
          <ul className="space-y-2 text-sm">
            {history.map((h, i) => (
              <li key={i} className="text-gray-300 border-b border-gray-700 pb-1">
                <b>{h.name}</b> ({h.token}) — <span className="text-gray-400">{h.time}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
