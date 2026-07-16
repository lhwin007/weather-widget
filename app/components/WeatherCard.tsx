"use client";

interface HourForecast {
  time: string;
  temp: number;
  code: number;
}

interface WeatherCardProps {
  currentTemp: number;
  currentCode: number;
  windSpeed: number;
  hours: HourForecast[];
  sunrise: string;
  sunset: string;
}

function formatHour(isoTime: string): string {
  const hour = parseInt(isoTime.split("T")[1].split(":")[0]);
  if (hour === 0) return "12AM";
  if (hour === 12) return "12PM";
  if (hour < 12) return `${hour}AM`;
  return `${hour - 12}PM`;
}

function formatTime(isoTime: string): string {
  return isoTime.split("T")[1];
}

function isRainingCode(code: number): boolean {
  return (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95;
}

type IconType = "sun" | "cloud" | "rain" | "snow";

function getIconType(code: number): IconType {
  if (code === 0 || code === 1) return "sun";
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  return "cloud";
}

const SunIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"
    style={{ animation: 'icon-spin 12s linear infinite', transformOrigin: 'center' }}>
    <circle cx="12" cy="12" r="4" />
    <line x1="12" y1="2" x2="12" y2="4" />
    <line x1="12" y1="20" x2="12" y2="22" />
    <line x1="2" y1="12" x2="4" y2="12" />
    <line x1="20" y1="12" x2="22" y2="12" />
    <line x1="4.93" y1="4.93" x2="6.34" y2="6.34" />
    <line x1="17.66" y1="17.66" x2="19.07" y2="19.07" />
    <line x1="4.93" y1="19.07" x2="6.34" y2="17.66" />
    <line x1="17.66" y1="6.34" x2="19.07" y2="4.93" />
  </svg>
);

const CloudIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
    <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
  </svg>
);

const RainIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round">
    <path d="M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25" />
    <line x1="8" y1="19" x2="8" y2="21" style={{ animation: 'drop-fall 1s ease-in infinite' }} />
    <line x1="12" y1="17" x2="12" y2="19" style={{ animation: 'drop-fall 1s ease-in infinite 0.25s' }} />
    <line x1="16" y1="19" x2="16" y2="21" style={{ animation: 'drop-fall 1s ease-in infinite 0.5s' }} />
  </svg>
);

const SnowIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"
    style={{ animation: 'icon-float 5s ease-in-out infinite' }}>
    <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
    <line x1="8" y1="16" x2="8" y2="20" style={{ animation: 'snow-sparkle 2s ease-in-out infinite' }} />
    <line x1="8" y1="20" x2="6" y2="18" style={{ animation: 'snow-sparkle 2s ease-in-out infinite 0.3s' }} />
    <line x1="8" y1="20" x2="10" y2="18" style={{ animation: 'snow-sparkle 2s ease-in-out infinite 0.6s' }} />
    <line x1="16" y1="16" x2="16" y2="20" style={{ animation: 'snow-sparkle 2s ease-in-out infinite 0.9s' }} />
    <line x1="16" y1="20" x2="14" y2="18" style={{ animation: 'snow-sparkle 2s ease-in-out infinite 1.2s' }} />
    <line x1="16" y1="20" x2="18" y2="18" style={{ animation: 'snow-sparkle 2s ease-in-out infinite 1.5s' }} />
  </svg>
);

function WeatherIcon({ code }: { code: number }) {
  const type = getIconType(code);
  if (type === "sun") return <SunIcon />;
  if (type === "rain") return <RainIcon />;
  if (type === "snow") return <SnowIcon />;
  return <CloudIcon />;
}

const SunriseIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 18a5 5 0 0 0-10 0" />
    <line x1="12" y1="2" x2="12" y2="9" />
    <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
    <line x1="1" y1="18" x2="3" y2="18" />
    <line x1="21" y1="18" x2="23" y2="18" />
    <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
    <polyline points="8 6 12 2 16 6" />
  </svg>
);

const SunsetIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 18a5 5 0 0 0-10 0" />
    <line x1="12" y1="9" x2="12" y2="2" />
    <line x1="4.22" y1="10.22" x2="5.64" y2="11.64" />
    <line x1="1" y1="18" x2="3" y2="18" />
    <line x1="21" y1="18" x2="23" y2="18" />
    <line x1="18.36" y1="11.64" x2="19.78" y2="10.22" />
    <polyline points="16 5 12 9 8 5" />
  </svg>
);

const rainDrops = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  top: `${(i * 17 + 5) % 30}px`,
  height: `${10 + (i * 7) % 8}px`,
  delay: `${((i * 7 + 3) % 20) / 10}s`,
  duration: `${(0.6 + ((i * 11) % 40) / 100).toFixed(2)}s`,
}));

const WindIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
  </svg>
);

export default function WeatherCard({
  currentTemp,
  currentCode,
  windSpeed,
  hours,
  sunrise,
  sunset,
}: WeatherCardProps) {
  const raining = isRainingCode(currentCode);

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
      {raining && (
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
      )}

      <div className="relative z-20 h-full p-8 flex flex-col text-white">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-lg font-bold leading-tight">Lofoten</p>
            <p className="text-sm font-medium opacity-60">Norway</p>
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
          <p className="text-xs font-semibold uppercase tracking-widest opacity-50 mb-3">
            Hourly Forecast
          </p>
          <div className="flex justify-between">
            {hours.map((hour) => (
              <div key={hour.time} className="flex flex-col items-center gap-1.5">
                <p className="text-xs font-semibold opacity-70">{formatHour(hour.time)}</p>
                <WeatherIcon code={hour.code} />
                <p className="text-sm font-semibold">{Math.round(hour.temp)}°</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center mt-5 pt-4 border-t border-white/20">
          <div className="flex items-center gap-1.5 opacity-80">
            <SunriseIcon />
            <span className="text-xs font-semibold">{formatTime(sunrise)}</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-80">
            <WindIcon />
            <span className="text-xs font-semibold">{windSpeed} km/h</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-80">
            <span className="text-xs font-semibold">{formatTime(sunset)}</span>
            <SunsetIcon />
          </div>
        </div>
      </div>
    </div>
  );
}
