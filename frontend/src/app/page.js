"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-600 to-purple-700 flex items-center justify-center">
      <div className="text-center text-white">
        <h1 className="text-6xl font-bold mb-6">
          AI Travel Planner
        </h1>

        <p className="text-xl mb-8">
          Plan your next trip with AI
        </p>

        <div className="space-x-4">
          <Link href="/login">
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold shadow">
              Login
            </button>
          </Link>

          <Link href="/register">
            <button className="bg-black text-white px-6 py-3 rounded-lg shadow">
              Register
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}