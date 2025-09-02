import React, { useState } from 'react';

const departments = ['Finance', 'Medical', 'Education', 'Food Distribution', 'Emergency Aid'];

const Registration = ({ onRegister }) => {
  const [formData, setFormData] = useState({
    cnic: '',
    name: '',
    phone: '',
    address: '',
    purpose: '',
    department: ''
  });

  const handleSubmit = () => {
    if (!formData.cnic || !formData.name || !formData.phone || !formData.purpose || !formData.department) {
      alert('Please fill in all required fields');
      return;
    }

    const newBeneficiary = {
      ...formData,
      id: Date.now(),
      token: `${formData.department.substring(0, 3).toUpperCase()}-${String(Date.now()).slice(-3)}`,
      status: 'In Progress',
      createdAt: new Date().toISOString(),
      remarks: ''
    };

    onRegister(newBeneficiary);
    setFormData({ cnic: '', name: '', phone: '', address: '', purpose: '', department: '' });
    alert(`✅ Registration successful! Token: ${newBeneficiary.token}`);
  };

  return (
    <div className="space-y-6 ml-[250px]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-100">Register Beneficiary</h1>
      </div>

      {/* Card */}
      <div className="bg-gray-900 rounded-lg shadow-lg border border-gray-700 p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* CNIC */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">CNIC *</label>
              <input
                type="text"
                value={formData.cnic}
                onChange={(e) => setFormData({ ...formData, cnic: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="12345-6789012-3"
              />
            </div>

            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Full Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="Enter full name"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Phone Number *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="+92-300-1234567"
              />
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Department *</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Address */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Address</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Enter complete address"
              rows={2}
            />
          </div>

          {/* Purpose */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Purpose of Visit *</label>
            <textarea
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
              placeholder="Describe the purpose of visit"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white px-6 py-2 rounded-md hover:from-cyan-500 hover:to-blue-600 transition duration-200 shadow-md"
            >
              Register & Generate Token
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;
