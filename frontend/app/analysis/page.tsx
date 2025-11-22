"use client";

import { useRouter } from "next/navigation";

export default function AnalysisPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold mb-6 text-center">Analysis</h1>

      <div className="max-w-xl mx-auto grid grid-cols-1 gap-6">

        <button
          onClick={() => alert("Mental Health Analyzer Coming Soon!")}
          className="p-6 bg-white shadow-lg border rounded-xl hover:bg-pink-100 transition text-lg font-semibold"
        >
          Mental Health Analyzer
        </button>

        <button
          onClick={() => alert("Learning Analyzer Coming Soon!")}
          className="p-6 bg-white shadow-lg border rounded-xl hover:bg-yellow-100 transition text-lg font-semibold"
        >
          Learning Analyzer
        </button>

      </div>
    </div>
  );
}
