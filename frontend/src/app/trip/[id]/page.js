"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "../../../utils/api";

export default function TripPage() {
  const params = useParams();
  const router = useRouter();

  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params?.id) {
      loadTrip();
    }
  }, [params]);

  const loadTrip = async () => {
    try {
      const res = await api.get(
        `/trips/${params.id}`
      );

      setTrip(res.data);
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Failed to load trip"
      );
    } finally {
      setLoading(false);
    }
  };

  const deleteTrip = async () => {
    const ok = confirm(
      "Delete this trip?"
    );

    if (!ok) {
      return;
    }

    try {
      await api.delete(
        `/trips/${params.id}`
      );

      router.push("/dashboard");
    } catch (err) {
      alert("Failed to delete trip");
    }
  };

  if (loading) {
    return (
      <div className="p-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-10 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold">
          {trip.destination}
        </h1>

        <button
          onClick={deleteTrip}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Delete Trip
        </button>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">
          Budget
        </h2>

        <p>
          Flights: $
          {trip.estimatedBudget?.flights}
        </p>

        <p>
          Accommodation: $
          {trip.estimatedBudget?.accommodation}
        </p>

        <p>
          Food: $
          {trip.estimatedBudget?.food}
        </p>

        <p>
          Activities: $
          {trip.estimatedBudget?.activities}
        </p>

        <p className="font-bold mt-3">
          Total: $
          {trip.estimatedBudget?.total}
        </p>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">
          Itinerary
        </h2>

        {trip.itinerary?.map((day) => (
          <div
            key={day.day}
            className="mb-6"
          >
            <h3 className="text-xl font-bold">
              Day {day.day}
            </h3>

            {day.activities?.map(
              (item, index) => (
                <div
                  key={index}
                  className="border p-3 rounded mt-3"
                >
                  <h4 className="font-semibold">
                    {item.title}
                  </h4>

                  <p>
                    {item.description}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.time}
                  </p>
                </div>
              )
            )}
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">
          Hotels
        </h2>

        {trip.hotels?.map(
          (hotel, index) => (
            <div
              key={index}
              className="border p-3 rounded mb-3"
            >
              <h3 className="font-bold">
                {hotel.name}
              </h3>

              <p>{hotel.type}</p>

              <p>${hotel.price}</p>

              <p>
                ⭐ {hotel.rating}
              </p>
            </div>
          )
        )}
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-semibold mb-4">
          Packing List
        </h2>

        <ul className="list-disc ml-5">
          {trip.packingList?.map(
            (item, index) => (
              <li key={index}>
                {item}
              </li>
            )
          )}
        </ul>
      </div>
    </div>
  );
}