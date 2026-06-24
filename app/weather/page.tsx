"use client";
import { useState } from "react";
import Link from "next/link";

const weatherData: Record<string, any> = {
  "Uttar Pradesh": {
    city: "Lucknow",
    temp: 38,
    feels: 42,
    humidity: 65,
    wind: 14,
    condition: "Partly Cloudy",
    icon: "⛅",
    forecast: [
      {
        day: "Today",
        icon: "⛅",
        high: 38,
        low: 26,
        rain: 20,
        condition: "Partly Cloudy",
      },
      {
        day: "Tomorrow",
        icon: "🌧️",
        high: 32,
        low: 24,
        rain: 75,
        condition: "Heavy Rain",
      },
      {
        day: "Wednesday",
        icon: "🌦️",
        high: 30,
        low: 23,
        rain: 55,
        condition: "Light Rain",
      },
      {
        day: "Thursday",
        icon: "☀️",
        high: 36,
        low: 25,
        rain: 5,
        condition: "Sunny",
      },
      {
        day: "Friday",
        icon: "☀️",
        high: 39,
        low: 27,
        rain: 5,
        condition: "Hot & Sunny",
      },
      {
        day: "Saturday",
        icon: "⛅",
        high: 35,
        low: 24,
        rain: 25,
        condition: "Partly Cloudy",
      },
      {
        day: "Sunday",
        icon: "🌧️",
        high: 29,
        low: 22,
        rain: 80,
        condition: "Rainy",
      },
    ],
    advice:
      "Heavy rain expected tomorrow — avoid spraying pesticides. Good time to irrigate fields today.",
  },
  Bihar: {
    city: "Patna",
    temp: 36,
    feels: 40,
    humidity: 72,
    wind: 12,
    condition: "Humid & Cloudy",
    icon: "🌥️",
    forecast: [
      {
        day: "Today",
        icon: "🌥️",
        high: 36,
        low: 27,
        rain: 40,
        condition: "Cloudy",
      },
      {
        day: "Tomorrow",
        icon: "🌧️",
        high: 31,
        low: 25,
        rain: 85,
        condition: "Heavy Rain",
      },
      {
        day: "Wednesday",
        icon: "🌧️",
        high: 29,
        low: 23,
        rain: 70,
        condition: "Rainy",
      },
      {
        day: "Thursday",
        icon: "🌦️",
        high: 33,
        low: 24,
        rain: 40,
        condition: "Light Rain",
      },
      {
        day: "Friday",
        icon: "⛅",
        high: 35,
        low: 25,
        rain: 15,
        condition: "Partly Cloudy",
      },
      {
        day: "Saturday",
        icon: "☀️",
        high: 37,
        low: 26,
        rain: 5,
        condition: "Sunny",
      },
      {
        day: "Sunday",
        icon: "☀️",
        high: 38,
        low: 27,
        rain: 5,
        condition: "Hot & Sunny",
      },
    ],
    advice:
      "Monsoon active this week. Ensure proper drainage in fields to avoid waterlogging.",
  },
  Punjab: {
    city: "Ludhiana",
    temp: 34,
    feels: 37,
    humidity: 55,
    wind: 18,
    condition: "Sunny",
    icon: "☀️",
    forecast: [
      {
        day: "Today",
        icon: "☀️",
        high: 34,
        low: 22,
        rain: 5,
        condition: "Sunny",
      },
      {
        day: "Tomorrow",
        icon: "☀️",
        high: 36,
        low: 23,
        rain: 5,
        condition: "Hot & Sunny",
      },
      {
        day: "Wednesday",
        icon: "⛅",
        high: 33,
        low: 21,
        rain: 20,
        condition: "Partly Cloudy",
      },
      {
        day: "Thursday",
        icon: "🌦️",
        high: 29,
        low: 20,
        rain: 50,
        condition: "Light Rain",
      },
      {
        day: "Friday",
        icon: "🌧️",
        high: 27,
        low: 19,
        rain: 75,
        condition: "Heavy Rain",
      },
      {
        day: "Saturday",
        icon: "🌦️",
        high: 30,
        low: 20,
        rain: 45,
        condition: "Showers",
      },
      {
        day: "Sunday",
        icon: "⛅",
        high: 32,
        low: 21,
        rain: 20,
        condition: "Partly Cloudy",
      },
    ],
    advice:
      "Clear weather today and tomorrow — ideal for harvesting. Rain expected from Thursday.",
  },
  Maharashtra: {
    city: "Pune",
    temp: 29,
    feels: 32,
    humidity: 80,
    wind: 22,
    condition: "Monsoon Rain",
    icon: "🌧️",
    forecast: [
      {
        day: "Today",
        icon: "🌧️",
        high: 29,
        low: 22,
        rain: 90,
        condition: "Heavy Rain",
      },
      {
        day: "Tomorrow",
        icon: "🌧️",
        high: 27,
        low: 21,
        rain: 85,
        condition: "Heavy Rain",
      },
      {
        day: "Wednesday",
        icon: "🌦️",
        high: 28,
        low: 22,
        rain: 60,
        condition: "Showers",
      },
      {
        day: "Thursday",
        icon: "🌦️",
        high: 30,
        low: 23,
        rain: 55,
        condition: "Light Rain",
      },
      {
        day: "Friday",
        icon: "⛅",
        high: 31,
        low: 23,
        rain: 30,
        condition: "Partly Cloudy",
      },
      {
        day: "Saturday",
        icon: "🌧️",
        high: 28,
        low: 21,
        rain: 80,
        condition: "Rainy",
      },
      {
        day: "Sunday",
        icon: "🌧️",
        high: 27,
        low: 20,
        rain: 88,
        condition: "Heavy Rain",
      },
    ],
    advice:
      "Active monsoon week. Avoid field work during peak rain hours. Check for fungal infections.",
  },
  Haryana: {
    city: "Hisar",
    temp: 40,
    feels: 44,
    humidity: 45,
    wind: 16,
    condition: "Hot & Sunny",
    icon: "🌞",
    forecast: [
      {
        day: "Today",
        icon: "🌞",
        high: 40,
        low: 28,
        rain: 2,
        condition: "Very Hot",
      },
      {
        day: "Tomorrow",
        icon: "☀️",
        high: 41,
        low: 29,
        rain: 2,
        condition: "Hot & Sunny",
      },
      {
        day: "Wednesday",
        icon: "⛅",
        high: 37,
        low: 26,
        rain: 15,
        condition: "Partly Cloudy",
      },
      {
        day: "Thursday",
        icon: "🌦️",
        high: 33,
        low: 24,
        rain: 45,
        condition: "Light Rain",
      },
      {
        day: "Friday",
        icon: "🌧️",
        high: 30,
        low: 22,
        rain: 70,
        condition: "Rainy",
      },
      {
        day: "Saturday",
        icon: "⛅",
        high: 34,
        low: 23,
        rain: 20,
        condition: "Partly Cloudy",
      },
      {
        day: "Sunday",
        icon: "☀️",
        high: 37,
        low: 25,
        rain: 5,
        condition: "Sunny",
      },
    ],
    advice:
      "Extreme heat today — irrigate crops early morning or evening only. Relief expected Thursday.",
  },
};

const states = Object.keys(weatherData);

export default function WeatherPage() {
  const [selectedState, setSelectedState] = useState("Uttar Pradesh");
  const w = weatherData[selectedState];

  const rainColor = (r: number) =>
    r > 60 ? "#60a5fa" : r > 30 ? "#fbbf24" : "#4ade80";

  return (
    <div
      style={{
        background: "#0a0f0a",
        minHeight: "100vh",
        fontFamily: "'Inter',sans-serif",
        color: "#fff",
      }}
    >
      <div
        style={{
          position: "fixed",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(96,165,250,0.07) 0%,transparent 70%)",
          top: "-150px",
          left: "-150px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          position: "sticky",
          top: 0,
          zIndex: 100,
          background: "rgba(10,15,10,0.85)",
          backdropFilter: "blur(12px)",
        }}
      >
        <Link
          href="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            textDecoration: "none",
          }}
        >
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "16px",
            }}
          >
            🌱
          </div>
          <span
            style={{
              fontSize: "16px",
              fontWeight: 800,
              background: "linear-gradient(90deg,#4ade80,#22c55e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            KisanSaathi
          </span>
        </Link>
        <Link
          href="/dashboard"
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.5)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "7px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          ← Dashboard
        </Link>
      </nav>

      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
          padding: "40px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "32px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "7px",
                background: "rgba(96,165,250,0.1)",
                border: "1px solid rgba(96,165,250,0.3)",
                color: "#60a5fa",
                fontSize: "12px",
                fontWeight: 500,
                padding: "5px 14px",
                borderRadius: "999px",
                marginBottom: "14px",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  background: "#60a5fa",
                  borderRadius: "50%",
                  display: "inline-block",
                }}
              />
              7-Day Forecast
            </div>
            <h1
              style={{
                fontSize: "36px",
                fontWeight: 900,
                letterSpacing: "-1.2px",
              }}
            >
              <span
                style={{
                  background: "linear-gradient(135deg,#60a5fa,#93c5fd)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Weather
              </span>{" "}
              Forecast
            </h1>
          </div>
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            style={{
              padding: "11px 16px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              color: "#fff",
              fontSize: "14px",
              fontFamily: "'Inter',sans-serif",
              outline: "none",
              cursor: "pointer",
            }}
          >
            {states.map((s) => (
              <option key={s} value={s} style={{ background: "#0a0f0a" }}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {/* Current Weather Card */}
        <div
          style={{
            background:
              "linear-gradient(135deg,rgba(96,165,250,0.12),rgba(59,130,246,0.06))",
            border: "1px solid rgba(96,165,250,0.2)",
            borderRadius: "24px",
            padding: "32px",
            marginBottom: "20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.4)",
                marginBottom: "6px",
              }}
            >
              📍 {w.city}, {selectedState}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "12px",
                marginBottom: "8px",
              }}
            >
              <span
                style={{
                  fontSize: "72px",
                  fontWeight: 900,
                  color: "#fff",
                  lineHeight: 1,
                }}
              >
                {w.temp}°
              </span>
              <span style={{ fontSize: "28px", marginBottom: "10px" }}>
                {w.icon}
              </span>
            </div>
            <p
              style={{
                fontSize: "18px",
                color: "rgba(255,255,255,0.7)",
                fontWeight: 500,
              }}
            >
              {w.condition}
            </p>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.35)",
                marginTop: "4px",
              }}
            >
              Feels like {w.feels}°C
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "14px",
            }}
          >
            {[
              { label: "Humidity", value: `${w.humidity}%`, icon: "💧" },
              { label: "Wind Speed", value: `${w.wind} km/h`, icon: "💨" },
              {
                label: "Rain Chance",
                value: `${w.forecast[0].rain}%`,
                icon: "🌧️",
              },
              {
                label: "Condition",
                value: w.condition.split(" ")[0],
                icon: "🌡️",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "14px",
                  padding: "14px 18px",
                  minWidth: "120px",
                }}
              >
                <p style={{ fontSize: "18px", marginBottom: "4px" }}>
                  {stat.icon}
                </p>
                <p style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>
                  {stat.value}
                </p>
                <p
                  style={{ fontSize: "11px", color: "rgba(255,255,255,0.35)" }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Farming Advice */}
        <div
          style={{
            background: "rgba(34,197,94,0.06)",
            border: "1px solid rgba(34,197,94,0.15)",
            borderRadius: "14px",
            padding: "16px 20px",
            marginBottom: "24px",
            display: "flex",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "22px" }}>🌾</span>
          <div>
            <p
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#4ade80",
                marginBottom: "3px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Farming Advice
            </p>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.5)",
                lineHeight: 1.6,
              }}
            >
              {w.advice}
            </p>
          </div>
        </div>

        {/* 7-Day Forecast */}
        <h2
          style={{
            fontSize: "16px",
            fontWeight: 700,
            color: "rgba(255,255,255,0.6)",
            marginBottom: "14px",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          7-Day Forecast
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(7,1fr)",
            gap: "10px",
          }}
        >
          {w.forecast.map((day: any, i: number) => (
            <div
              key={i}
              style={{
                background:
                  i === 0 ? "rgba(96,165,250,0.1)" : "rgba(255,255,255,0.03)",
                border: `1px solid ${i === 0 ? "rgba(96,165,250,0.3)" : "rgba(255,255,255,0.07)"}`,
                borderRadius: "16px",
                padding: "16px 10px",
                textAlign: "center",
              }}
            >
              <p
                style={{
                  fontSize: "11px",
                  color: i === 0 ? "#60a5fa" : "rgba(255,255,255,0.4)",
                  fontWeight: 600,
                  marginBottom: "10px",
                }}
              >
                {day.day}
              </p>
              <p style={{ fontSize: "28px", marginBottom: "10px" }}>
                {day.icon}
              </p>
              <p style={{ fontSize: "15px", fontWeight: 800, color: "#fff" }}>
                {day.high}°
              </p>
              <p
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.3)",
                  marginBottom: "8px",
                }}
              >
                {day.low}°
              </p>
              <div
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderRadius: "999px",
                  padding: "3px 6px",
                }}
              >
                <p
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    color: rainColor(day.rain),
                  }}
                >
                  💧{day.rain}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
