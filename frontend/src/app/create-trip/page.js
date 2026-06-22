"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import api from "../../utils/api";

export default function CreateTripPage() {
  const router = useRouter();

  const [destination, setDestination] =
    useState("");

  const [days, setDays] = useState("");

  const [budget, setBudget] =
    useState("Medium");

  const [interests, setInterests] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const createTrip = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await api.post(
        "/trips/generate",
        {
          destination,
          days: Number(days),
          budget,
          interests: interests
            .split(",")
            .map((item) => item.trim())
        }
      );

      router.push(`/trip/${res.data._id}`);
    } catch {
      alert("Failed to generate trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-12">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-10">
          <h1 className="text-4xl font-bold text-center mb-8">
            Create Your Trip
          </h1>

          <form
            onSubmit={createTrip}
            className="space-y-5"
          >
            <input
              type="text"
              placeholder="Destination"
              className="w-full border p-4 rounded-lg"
              value={destination}
              onChange={(e) =>
                setDestination(e.target.value)
              }
            />

            <input
              type="number"
              placeholder="Days"
              className="w-full border p-4 rounded-lg"
              value={days}
              onChange={(e) =>
                setDays(e.target.value)
              }
            />

            <select
              className="w-full border p-4 rounded-lg"
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <input
              type="text"
              placeholder="Food, Adventure, Shopping"
              className="w-full border p-4 rounded-lg"
              value={interests}
              onChange={(e) =>
                setInterests(e.target.value)
              }
            />

            <button
              className="w-full bg-blue-600 text-white p-4 rounded-lg"
            >
              {loading
                ? "Generating..."
                : "Generate Trip"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}