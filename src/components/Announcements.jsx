import React, { useState, useEffect } from "react";

const Announcements = () => {
  // ✅ Load from localStorage or fallback to default announcements
  const [announcements, setAnnouncements] = useState(
    JSON.parse(localStorage.getItem("announcements")) || [
      { id: 1, title: "System Update", message: "The system will be down for maintenance tonight at 11 PM." },
      { id: 2, title: "New Feature", message: "Token Scanner is now available on the dashboard!" },
    ]
  );

  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");

  // ✅ Sync with localStorage whenever announcements change
  useEffect(() => {
    localStorage.setItem("announcements", JSON.stringify(announcements));
  }, [announcements]);

  // Add
  const addAnnouncement = () => {
    if (!title.trim() || !message.trim()) return;
    const newAnnouncement = {
      id: Date.now(),
      title,
      message,
    };
    setAnnouncements([newAnnouncement, ...announcements]);
    setTitle("");
    setMessage("");
  };

  // Delete
  const deleteAnnouncement = (id) => {
    const updated = announcements.filter((a) => a.id !== id);
    setAnnouncements(updated);
  };

  return (
    <div className="p-6 w-[1120px] ml-[250px] text-gray-100">
      <h2 className="text-2xl font-bold mb-4">📢 Announcements</h2>

      {/* Add New Announcement */}
      <div className="bg-gray-800 p-4 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold mb-3">Add New Announcement</h3>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-gray-100 mb-2"
        />
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-gray-100 mb-2"
          rows="3"
        />
        <button
          onClick={addAnnouncement}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-medium"
        >
          Add Announcement
        </button>
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.length === 0 ? (
          <p className="text-gray-400">No announcements yet.</p>
        ) : (
          announcements.map((a) => (
            <div
              key={a.id}
              className="bg-gray-800 p-4 rounded-lg shadow flex justify-between items-start"
            >
              <div>
                <h4 className="font-bold text-lg">{a.title}</h4>
                <p className="text-gray-300">{a.message}</p>
              </div>
              <button
                onClick={() => deleteAnnouncement(a.id)}
                className="text-red-400 hover:text-red-300 font-medium ml-4"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Announcements;
