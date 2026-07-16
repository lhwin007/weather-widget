import WeatherCardMinimal from "../components/WeatherCardMinimal";

async function getCurrentTemp(): Promise<number> {
  const res = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=68.2&longitude=14.4&current=temperature_2m&timezone=Europe%2FOslo",
    { next: { revalidate: 1800 } }
  );
  if (!res.ok) throw new Error("Failed to fetch weather");
  const data = await res.json();
  return Math.round(data.current.temperature_2m);
}

export default async function MinimalPage() {
  const [currentTemp, time] = await Promise.all([
    getCurrentTemp(),
    Promise.resolve(
      new Date().toLocaleTimeString("en-US", {
        timeZone: "Europe/Oslo",
        hour: "numeric",
        minute: "2-digit",
      })
    ),
  ]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#18181B]">
      <WeatherCardMinimal currentTemp={currentTemp} time={time} />
    </main>
  );
}
