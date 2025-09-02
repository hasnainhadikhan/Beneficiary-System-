import React from "react";

const BeneficiarySettings = () => {
  return (
    <div className="p-6 bg-white shadow rounded-lg">
      <h2 className="text-xl font-bold mb-4">Beneficiary Settings ⚙️</h2>
      <p className="text-gray-600">
        Here you can manage beneficiary preferences, update configurations,
        and adjust system-wide settings related to beneficiaries.
      </p>

      {/* Example settings UI */}
      <div className="mt-6 space-y-4">
        <div>
          <label className="block font-medium text-gray-700">Notification Preference</label>
          <select className="mt-1 w-full border rounded p-2">
            <option>Email</option>
            <option>SMS</option>
            <option>Both</option>
          </select>
        </div>

        <div>
          <label className="block font-medium text-gray-700">Max Beneficiaries Allowed</label>
          <input type="number" defaultValue={5} className="mt-1 w-full border rounded p-2" />
        </div>

        <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg shadow hover:bg-cyan-700">
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default BeneficiarySettings;
