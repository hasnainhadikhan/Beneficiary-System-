import React, { useState } from "react";
import { User } from "lucide-react";

const ProfilePage = ({ user, onProfileUpdate }) => {
  const [name, setName] = useState(user?.name || "John Doe");
  const [email, setEmail] = useState(user?.email || "johndoe@email.com");
  const [avatar, setAvatar] = useState(user?.avatar || null);

  // ✅ Convert image to Base64
  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatar(reader.result); // ✅ Base64 image (persists in localStorage)
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const updatedUser = { ...user, name, email, avatar };
    onProfileUpdate(updatedUser); // 🔹 updates parent (state + localStorage)
    alert("Profile updated successfully!");
  };

  return (
    <div className="ml-[250px] p-6 bg-gray-900 min-h-screen text-gray-100">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <User className="mr-2 text-blue-400" /> Profile
      </h2>

      <div className="bg-gray-800 p-6 rounded-xl shadow-md space-y-4">
        {/* Avatar */}
        <div className="flex items-center gap-4">
          <img
            src={avatar || "https://via.placeholder.com/80"}
            alt="Avatar"
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-500"
          />
          <input type="file" accept="image/*" onChange={handleUpload} />
        </div>

        {/* User Info */}
        <div>
          <label className="block text-gray-400 text-sm">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
        </div>
        <div>
          <label className="block text-gray-400 text-sm">Email</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
        </div>

        {/* Change Password */}
        <div>
          <label className="block text-gray-400 text-sm">Change Password</label>
          <input
            type="password"
            placeholder="New password"
            className="w-full p-2 rounded bg-gray-700 text-white"
          />
        </div>

        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 rounded-lg text-white hover:bg-blue-700"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default ProfilePage;
