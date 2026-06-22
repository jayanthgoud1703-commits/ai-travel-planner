"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow mb-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/">
          <h1 className="text-2xl font-bold text-blue-600">
            AI Travel Planner
          </h1>
        </Link>

        <div className="space-x-6">
          <Link href="/dashboard">
            Dashboard
          </Link>

          <Link href="/create-trip">
            Create Trip
          </Link>
        </div>
      </div>
    </nav>
  );
}