"use client";
import { useState } from "react";

export default function SchedulePage() {
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `✅ Interview Scheduled!\n\nTitle: ${formData.title}\nDate: ${formData.date}\nTime: ${formData.time}`
    );
    setFormData({ title: "", date: "", time: "" });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-pink-50 to-purple-100 p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-pink-600 mb-6">
          📅 Schedule Interview
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Title */}
          <div>
            <label className="block font-medium text-gray-700">Interview Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
              placeholder="e.g., React.js Technical Round"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block font-medium text-gray-700">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
          </div>

          {/* Time */}
          <div>
            <label className="block font-medium text-gray-700">Time</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border rounded-xl focus:ring-2 focus:ring-pink-400 outline-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-pink-600 text-white py-2 rounded-xl hover:bg-pink-700 transition"
          >
            ✅ Schedule Interview
          </button>
        </form>
      </div>
    </div>
  );
}
