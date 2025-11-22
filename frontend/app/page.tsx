"use client";

import Image from "next/image";   // <-- YOU MISSED THIS
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-gradient-to-br from-blue-50 to-indigo-100">

      {/* LOGO */}
      <Image
        src="/logo.png"
        alt="App Logo"
        width={120}
        height={120}
        className="mb-6"
      />

      {/* Waving Emoji */}
      <div className="text-6xl animate-waving-hand mb-4 text-black">👋</div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-3 text-black">
        Welcome to AI Tutor
      </h1>

      {/* Tagline */}
      <p className="text-lg max-w-2xl text-center mb-6 text-black">
        Your personal AI learning companion designed to guide, mentor,
        and analyse your progress — helping you grow smarter every day.
      </p>

      {/* Button */}
      <button
        onClick={() => router.push("/login")}
        className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition transform hover:scale-105"
      >
        Start Your Journey →
      </button>

      {/* Waving Animation */}
      <style jsx>{`
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }

        .animate-waving-hand {
          animation: wave 2s infinite;
          transform-origin: 70% 70%;
          display: inline-block;
        }
      `}</style>
    </div>
  );
}
