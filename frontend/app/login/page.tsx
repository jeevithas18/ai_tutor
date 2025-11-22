"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState("login"); // login | signup
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState(""); 
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("User:", { mode, username, email, password });

    // Redirect to dashboard
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white shadow-2xl rounded-xl p-8 w-full max-w-md border border-gray-300">
        
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-black mb-6">
          {mode === "login" ? "Login" : "Sign Up"}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-black">

          {/* Username */}
          <input
            type="text"
            placeholder="Enter Username"
            required
            className="p-3 border rounded-lg w-full text-black"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Enter Email"
            required
            className="p-3 border rounded-lg w-full text-black"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter Password"
            required
            className="p-3 border rounded-lg w-full text-black"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Submit button */}
          <button
            type="submit"
            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            {mode === "login" ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Switch mode */}
        <p className="mt-4 text-center text-black text-sm">
          {mode === "login" ? (
            <>
              Don’t have an account?
              <button
                className="text-blue-600 font-semibold ml-1"
                onClick={() => setMode("signup")}
              >
                Sign up
              </button>
            </>
          ) : (
            <>
              Already have an account?
              <button
                className="text-blue-600 font-semibold ml-1"
                onClick={() => setMode("login")}
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
