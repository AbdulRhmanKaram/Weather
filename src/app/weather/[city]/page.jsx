export default async function Page({ params }) {
  const { city } = await params;
  console.log(city);

  const res = await fetch(
    `https://api.weatherapi.com/v1/current.json?key=de22b31b34bd45088c4115151263001&q=${city}`,
    { cache: "no-store" },
  );

  const data = await res.json();

  const weather = data.current;
  const location = data.location;

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-gray-900 shadow-lg p-6 text-center">
        <h1 className="text-2xl font-bold capitalize mb-2 text-white">
          {location.name}, {location.country}
        </h1>

        <img
          src={`https:${weather.condition.icon}`}
          alt={weather.condition.text}
          className="mx-auto mb-2"
        />

        <p className="text-5xl font-extrabold mb-2 text-gray-200">
          {weather.temp_c}°C
        </p>

        <p className="text-gray-300 mb-4">{weather.condition.text}</p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-gray-200 rounded-lg p-3 text-gray-900">
            💧 Humidity
            <div className="font-bold">{weather.humidity}%</div>
          </div>

          <div className="bg-gray-200 rounded-lg p-3 text-gray-900">
            🌬 Wind
            <div className="font-bold">{weather.wind_kph} km/h</div>
          </div>
        </div>
      </div>
    </div>
  );
}
