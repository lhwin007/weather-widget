import WeatherCard from "./components/WeatherCard";

interface WeatherResponse {
  current: {
    time: string;
    temperature_2m: number;
    weather_code: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
  };
  daily: {
    sunrise: string[];
    sunset: string[];
  };
}

async function getWeather(): Promise<WeatherResponse> {
  const res = await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=68.2&longitude=14.4&current=temperature_2m,weather_code&hourly=temperature_2m,weather_code&daily=sunrise,sunset&timezone=Europe%2FOslo",
    { next: { revalidate: 1800 } }
  );
  if (!res.ok) throw new Error("Failed to fetch weather");
  return res.json();
}

export default async function Home() {
  const data = await getWeather();

  const currentIndex = data.hourly.time.findIndex(
    (t) => t === data.current.time
  );
  const start = currentIndex >= 0 ? currentIndex : 0;

  const hours = data.hourly.time.slice(start, start + 6).map((time, i) => ({
    time,
    temp: data.hourly.temperature_2m[start + i],
    code: data.hourly.weather_code[start + i],
  }));

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#18181B]">
      <WeatherCard
        currentTemp={Math.round(data.current.temperature_2m)}
        currentCode={data.current.weather_code}
        hours={hours}
        sunrise={data.daily.sunrise[0]}
        sunset={data.daily.sunset[0]}
      />
    </main>
  );
}
