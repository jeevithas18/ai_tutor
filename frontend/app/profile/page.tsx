"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: "",
    level: "",
    institution: "",
    studentId: "",
    major: "",
    email: "",
    gpa: "",
  });

  const updateField = (field: string, value: string) => {
    setForm({ ...form, [field]: value });
  };

  const saveProfile = (e: any) => {
    e.preventDefault();
    alert("Profile Saved Successfully!");
    console.log(form);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-12 px-6 text-black">
      <div className="bg-white w-full max-w-2xl shadow-xl rounded-2xl p-10 border">

        <h1 className="text-3xl font-bold mb-6 text-center">Student Profile</h1>

        <form onSubmit={saveProfile} className="flex flex-col gap-6">

          {/* Name */}
          <div>
            <label className="block mb-2 font-semibold">Full Name</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">👤</span>
              <input
                type="text"
                placeholder="Enter Full Name"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                required
              />
            </div>
          </div>

          {/* School or College */}
          <div>
            <label className="block mb-2 font-semibold">School or College</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">🎓</span>
              <select
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.level}
                onChange={(e) => updateField("level", e.target.value)}
                required
              >
                <option value="">Select one</option>
                <option value="School Student">School Student</option>
                <option value="College Student">College Student</option>
              </select>
            </div>
          </div>

          {/* Institution Name */}
          <div>
            <label className="block mb-2 font-semibold">Institution Name</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">🏫</span>
              <input
                type="text"
                placeholder="Enter Institution Name"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.institution}
                onChange={(e) => updateField("institution", e.target.value)}
                required
              />
            </div>
          </div>

          {/* Student ID */}
          <div>
            <label className="block mb-2 font-semibold">Student ID</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">🆔</span>
              <input
                type="text"
                placeholder="Enter Student ID"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.studentId}
                onChange={(e) => updateField("studentId", e.target.value)}
                required
              />
            </div>
          </div>

          {/* Major */}
          <div>
            <label className="block mb-2 font-semibold">Major / Department</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">🧑‍🏫</span>
              <input
                type="text"
                placeholder="Enter Major"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.major}
                onChange={(e) => updateField("major", e.target.value)}
                required
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 font-semibold">Contact Email</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">✉️</span>
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                required
              />
            </div>
          </div>

          {/* GPA */}
          <div>
            <label className="block mb-2 font-semibold">Current GPA / Percentage</label>
            <div className="relative">
              <span className="absolute left-3 top-3 text-xl">📊</span>
              <input
                type="text"
                placeholder="e.g. 8.5 CGPA / 85%"
                className="w-full p-3 pl-10 border rounded-lg"
                value={form.gpa}
                onChange={(e) => updateField("gpa", e.target.value)}
                required
              />
            </div>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Save Profile
          </button>

        </form>

      </div>
    </div>
  );
}
