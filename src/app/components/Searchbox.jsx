"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const GOVERNORATES = [
  "Cairo",
  "Giza",
  "Alexandria",
  "Qalyubia",
  "Sharqia",
  "Dakahlia",
  "Gharbia",
  "Beheira",
  "Kafr El Sheikh",
  "Damietta",
  "Port Said",
  "Ismailia",
  "Suez",
  "Fayoum",
  "Beni Suef",
  "Minya",
  "Asyut",
  "Sohag",
  "Qena",
  "Luxor",
  "Aswan",
  "Red Sea",
  "New Valley",
  "Matrouh",
  "North Sinai",
  "South Sinai",
];

export default function Searchbox() {
  const router = useRouter();
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!city) return;
    router.push(`/weather/${city}`);
  }

  async function detectLocation() {
    if (!navigator.geolocation) {
      alert("المتصفح لا يدعم تحديد الموقع");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        // Reverse Geocoding
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
        );
        const data = await res.json();

        const governorate =
          data.address.state || data.address.city || data.address.county;

        if (!governorate) {
          alert("لم يتم التعرف على المحافظة");
          setLoading(false);
          return;
        }

        // تحويل الاسم ليكون مناسب للـ route
        router.push(`/weather/${governorate}`);
      },
      () => {
        alert("لم يتم السماح بالوصول للموقع");
        setLoading(false);
      },
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col items-center m-10 text-black gap-4"
    >
      <select
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="
          w-full h-[50px] px-3
          border border-gray-300
          rounded-lg
          bg-white
          focus:border-gray-500
          focus:outline-none
        "
      >
        <option value="">اختر المحافظة</option>
        {GOVERNORATES.map((gov) => (
          <option key={gov} value={gov}>
            {gov}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="bg-white text-black px-6 py-2 rounded-md"
      >
        Search
      </button>

      <button
        type="button"
        onClick={detectLocation}
        disabled={loading}
        className="bg-black text-white px-6 py-2 rounded-md"
      >
        {loading ? "جاري تحديد الموقع..." : "📍 استخدم موقعي الحالي"}
      </button>
    </form>
  );
}
