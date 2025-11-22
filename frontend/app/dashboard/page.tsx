"use client";

import { useRouter } from "next/navigation";
import { User, Bot, BarChart3 } from "lucide-react"; // icons

export default function Dashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen p-10 bg-gradient-to-br from-blue-50 to-indigo-100 text-black">

      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10">
        Welcome to Your Dashboard
      </h1>

      {/* Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

        {/* Profile Card */}
        <button
          onClick={() => router.push("/profile")}
          className="group bg-white shadow-xl border rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition transform"
        >
          <User className="w-14 h-14 text-blue-600 mb-4 group-hover:scale-110 transition" />
          <h2 className="text-2xl font-semibold">Profile</h2>
          <p className="mt-2 text-gray-600">
            View and edit your academic profile
          </p>
        </button>

        {/* AI Tutor Card */}
        <button
          onClick={() => router.push("/ai_tutor")}
          className="group bg-white shadow-xl border rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition transform"
        >
          <Bot className="w-14 h-14 text-purple-600 mb-4 group-hover:scale-110 transition" />
          <h2 className="text-2xl font-semibold">AI Tutor</h2>
          <p className="mt-2 text-gray-600">
            Chat with your Intelligent Study Assistant
          </p>
        </button>

        {/* Analysis Card */}
        <button
          onClick={() => router.push("/analysis")}
          className="group bg-white shadow-xl border rounded-2xl p-8 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition transform"
        >
          <BarChart3 className="w-14 h-14 text-green-600 mb-4 group-hover:scale-110 transition" />
          <h2 className="text-2xl font-semibold">Analysis</h2>
          <p className="mt-2 text-gray-600">
            View learning & mental health analysis tools
          </p>
        </button>

      </div>
    </div>
  );
}
