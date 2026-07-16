"use client";

interface WeatherCardMinimalProps {
  currentTemp: number;
  time: string;
}

const rainDrops = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 17 + 5) % 30}px`,
  height: `${10 + (i * 7) % 8}px`,
  delay: `${((i * 7 + 3) % 20) / 10}s`,
  duration: `${(1.8 + ((i * 11) % 80) / 100).toFixed(2)}s`,
}));

export default function WeatherCardMinimal({ currentTemp, time }: WeatherCardMinimalProps) {
  return (
    <div
      className="relative w-[400px] h-[400px] rounded-2xl overflow-hidden"
      style={{
        backgroundImage:
          "url('/lofoten-bg.png'), linear-gradient(to bottom, #3A3D35 0%, #2D3028 30%, #1E211A 60%, #1C1F17 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 z-10">
        {rainDrops.map((drop) => (
          <div
            key={drop.id}
            className="rain-drop"
            style={{
              left: drop.left,
              top: drop.top,
              height: drop.height,
              animationDuration: drop.duration,
              animationDelay: drop.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-20 h-full p-8 flex flex-col text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-lg font-bold leading-tight">Today</p>
            <p className="text-sm font-medium opacity-60">{time}</p>
          </div>
          <p
            className="font-black leading-none"
            style={{ fontSize: "72px", letterSpacing: "-2px", marginTop: "-8px" }}
          >
            {currentTemp}°
          </p>
        </div>

        <div className="flex-1" />

        <div>
          <p className="text-lg font-bold leading-tight">Lofoten</p>
          <p className="text-sm font-medium opacity-60">Norway</p>
        </div>
      </div>
    </div>
  );
}
