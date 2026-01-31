"use client";

import { useState } from "react";

export default function UserLocation() {
  const [location, setLocation] = useState<{ lat: number; lon: number } | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("المتصفح لا يدعم تحديد الموقع!");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lon: position.coords.longitude,
        });
      },
      (err) => {
        setError(err.message);
      },
    );
  };

  console.log(" Latitude: " + location?.lat + " Longitude: " + location?.lon);
  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <button
        onClick={getLocation}
        className="px-6 py-2 bg-blue-500 text-white rounded-md"
      >
        تحديد موقعي
      </button>

      {location && (
        <p className="mt-4">
          Latitude: {location.lat}, Longitude: {location.lon}
        </p>
      )}

      {error && <p className="mt-4 text-red-500">{error}</p>}
    </div>
  );
}
