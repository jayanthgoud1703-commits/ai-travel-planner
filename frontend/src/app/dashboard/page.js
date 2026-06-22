"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../../utils/api";
import Navbar from "../../components/Navbar";

export default function DashboardPage() {
  const [trips, setTrips] = useState([]);

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      const res = await api.get("/trips");
      setTrips(res.data);
    } catch {}
  };

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 p-10">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-2xl p-8 mb-8">
          <h1 className="text-5xl font-bold">
            My Trips
          </h1>

          <p className="mt-3">
            Manage your AI travel plans.
          </p>
        </div>

        <div className="flex gap-4 mb-8">
          <Link href="/create-trip">
            <button className="bg-blue-600 text-white px-5 py-3 rounded-lg">
              Create Trip
            </button>
          </Link>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-5 py-3 rounded-lg"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {trips.map((trip) => (
            <Link
              key={trip._id}
              href={`/trip/${trip._id}`}
            >
              <div className="bg-white rounded-2xl shadow p-6 hover:shadow-xl transition cursor-pointer">
                <h2 className="text-2xl font-bold">
                  {trip.destination}
                </h2>

                <p className="mt-3">
                  Days: {trip.days}
                </p>

                <p>
                  Budget: {trip.budget}
                </p>

                <p className="text-blue-600 mt-4">
                  View Trip →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}