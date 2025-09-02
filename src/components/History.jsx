import React, { useState } from "react";

const History = ({ beneficiaries }) => {
  const [search, setSearch] = useState("");

  // 🔍 Filter by CNIC, Phone, or Name
  const filtered = beneficiaries.filter(
    (b) =>
      b.cnic.includes(search) ||
      b.phone.includes(search) ||
      b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md  ml-[250px]">
      <h2 className="text-2xl font-bold mb-4 text-white">📜 History Logs</h2>

      {/* 🔍 Search Bar */}
      <input
        type="text"
        placeholder="Search by CNIC, Phone, or Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 p-2 border rounded-lg text-white bg-gray-700 placeholder-gray-400 focus:outline-none f0"
      />

      {/* Logs Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse border ">
          <thead>
            <tr className="bg-gray-900 border-gray-500 text-left text-white">
              <th className="border p-2">Date</th>
              <th className="border p-2">Token</th>
              <th className="border p-2">CNIC</th>
              <th className="border p-2">Name</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Purpose</th>
              <th className="border p-2">Status</th>
              <th className="border p-2">Remarks</th>
              <th className="border p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length > 0 ? (
              filtered.map((b) => (
                <tr key={b.id} className="border-gray-500 hover:bg-gray-800">
                  <td className="border border-gray-500 p-2 text-white">
                    {new Date(b.createdAt).toLocaleString()}
                  </td>
                  <td className="border border-gray-500 p-2 text-white">{b.token}</td>
                  <td className="border border-gray-500 p-2 text-white" >{b.cnic}</td>
                  <td className="border border-gray-500 p-2 text-white">{b.name}</td>
                  <td className="border border-gray-500 p-2 text-white ">{b.department}</td>
                  <td className="border border-gray-500 p-2 text-white ">{b.department}</td>
                  <td className="border border-gray-500 p-2 text-white">{b.purpose}</td>
                  <td className="border border-gray-500 p-2 text-white">{b.status}</td>
                  <td className="border border-gray-500 p-2 text-white">{b.remarks || "-"}

                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="p-4 text-center text-white" colSpan="8">
                  No matching records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default History;
