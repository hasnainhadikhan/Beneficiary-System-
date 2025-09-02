import React, { useState } from "react";
import { Search, QrCode, Trash2, Edit3 } from "lucide-react";

const BeneficiaryList = ({ beneficiaries, onUpdateStatus, onEdit, onDelete }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState(null);

  // ✅ Search + Filter
  const filteredBeneficiaries = beneficiaries.filter((b) => {
    const matchesSearch =
      b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.cnic.includes(searchTerm) ||
      b.phone.includes(searchTerm);

    const matchesStatus = !statusFilter || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // ✅ Handle Edit
  const handleEditClick = (beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setIsEditing(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setSelectedBeneficiary((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditSubmit = () => {
    if (selectedBeneficiary) {
      onEdit(selectedBeneficiary);
      setIsEditing(false);
      setSelectedBeneficiary(null);
    }
  };

  const handleCloseModal = () => {
    setIsEditing(false);
    setIsDeleting(false);
    setSelectedBeneficiary(null);
  };

  // ✅ Handle Delete
  const handleDeleteClick = (beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setIsDeleting(true);
  };

  const confirmDelete = () => {
    if (selectedBeneficiary) {
      onDelete(selectedBeneficiary.id);
      setIsDeleting(false);
      setSelectedBeneficiary(null);
    }
  };

  return (
    <div className="space-y-6  ml-[250px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-100">Beneficiaries</h1>
      </div>

      {/* 🔎 Search & Filter */}
      <div className="bg-gray-800 p-4 rounded-lg shadow-sm border border-white/10 ">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-300 w-5 h-5 mt-[-10px]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-white/10 bg-gray-900 text-gray-100 rounded-md focus:ring-2 focus:ring-indigo-500"
                placeholder="Search by name, CNIC, or phone..."
              />
            </div>
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-gray-900 text-gray-200 border border-white/10 rounded-md focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Status</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>
          </div>
        </div>
      </div>

      {/* 📋 Table */}
      <div className="rounded-lg shadow-md border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full max-w-6xl mx-auto table-auto divide-y divide-white/10">
            <thead className="bg-gray-900">
              <tr>
                {["Beneficiary", "Contact", "Purpose", "Token", "Status", "Actions"].map((head) => (
                  <th
                    key={head}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider"
                  >
                    {head}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-gray-800 divide-y divide-white/10">
              {filteredBeneficiaries.map((b) => (
                <tr key={b.id} className="hover:bg-gray-700 transition">
                  <td className="px-4 py-2">
                    <div className="text-sm font-medium text-gray-100">{b.name}</div>
                    <div className="text-sm text-gray-400">{b.cnic}</div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="text-sm text-gray-100">{b.phone}</div>
                    <div className="text-sm text-gray-400 truncate max-w-xs">{b.address}</div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="text-sm text-gray-100">{b.purpose}</div>
                    <div className="text-sm text-gray-400">{b.department}</div>
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex items-center text-gray-200">
                      <QrCode className="w-4 h-4 mr-2 text-indigo-400" />
                      <span className="text-sm font-mono">{b.token}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        b.status === "Completed"
                          ? "bg-green-500/20 text-green-400"
                          : "bg-yellow-500/20 text-yellow-300"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-2 text-sm flex space-x-3">
                    <button
                      onClick={() =>
                        onUpdateStatus(b.id, b.status === "In Progress" ? "Completed" : "In Progress")
                      }
                      className="text-indigo-400 hover:text-indigo-300"
                    >
                      {b.status === "In Progress" ? "Complete" : "Reopen"}
                    </button>

                    <button
                      onClick={() => handleEditClick(b)}
                      className="flex items-center text-blue-400 hover:text-blue-300"
                    >
                      <Edit3 className="w-4 h-4 mr-1" /> Edit
                    </button>

                    <button
                      onClick={() => handleDeleteClick(b)}
                      className="flex items-center text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="w-4 h-4 mr-1" /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ✏️ Edit Modal */}
      {isEditing && selectedBeneficiary && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm"
            onClick={handleCloseModal}
          ></div>

          <div className="relative bg-gray-800 w-full max-w-lg p-6 rounded-2xl shadow-2xl animate-fadeIn border border-white/10">
            <h2 className="text-2xl font-bold text-gray-100 mb-4 text-center">✏️ Edit Beneficiary</h2>

            <div className="space-y-4">
              <input
                type="text"
                name="name"
                value={selectedBeneficiary.name}
                onChange={handleEditChange}
                className="w-full border border-white/10 bg-gray-900 text-gray-100 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Full Name"
              />
              <input
                type="text"
                name="phone"
                value={selectedBeneficiary.phone}
                onChange={handleEditChange}
                className="w-full border border-white/10 bg-gray-900 text-gray-100 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Phone Number"
              />
              <input
                type="text"
                name="address"
                value={selectedBeneficiary.address}
                onChange={handleEditChange}
                className="w-full border border-white/10 bg-gray-900 text-gray-100 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Address"
              />
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={handleCloseModal}
                className="px-5 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 🗑 Delete Confirmation Modal */}
      {isDeleting && selectedBeneficiary && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div
            className="absolute inset-0 bg-gray-900 bg-opacity-70 backdrop-blur-sm"
            onClick={handleCloseModal}
          ></div>

          <div className="relative bg-gray-800 w-full max-w-md p-6 rounded-2xl shadow-2xl animate-fadeIn border border-white/10 text-center">
            <Trash2 className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h2 className="text-xl font-bold text-gray-100 mb-2">Delete Beneficiary</h2>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-white">{selectedBeneficiary.name}</span>?  
              This action cannot be undone.
            </p>

            <div className="flex justify-center space-x-4">
              <button
                onClick={handleCloseModal}
                className="px-5 py-2 rounded-lg bg-gray-700 text-gray-300 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2 rounded-lg bg-red-600 text-white hover:bg-red-500"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BeneficiaryList;
