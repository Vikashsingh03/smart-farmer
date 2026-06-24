"use client";
import { useState } from "react";
import Link from "next/link";

const mandiData: Record<string, any[]> = {
  "Uttar Pradesh": [
    {
      crop: "Wheat",
      price: 2150,
      unit: "per quintal",
      change: "+45",
      trend: "up",
    },
    {
      crop: "Rice",
      price: 3200,
      unit: "per quintal",
      change: "+120",
      trend: "up",
    },
    {
      crop: "Mustard",
      price: 5400,
      unit: "per quintal",
      change: "-80",
      trend: "down",
    },
    {
      crop: "Maize",
      price: 1850,
      unit: "per quintal",
      change: "+30",
      trend: "up",
    },
    {
      crop: "Potato",
      price: 1200,
      unit: "per quintal",
      change: "-50",
      trend: "down",
    },
    {
      crop: "Onion",
      price: 2800,
      unit: "per quintal",
      change: "+200",
      trend: "up",
    },
  ],
  Bihar: [
    {
      crop: "Rice",
      price: 3100,
      unit: "per quintal",
      change: "+90",
      trend: "up",
    },
    {
      crop: "Wheat",
      price: 2080,
      unit: "per quintal",
      change: "+20",
      trend: "up",
    },
    {
      crop: "Maize",
      price: 1780,
      unit: "per quintal",
      change: "-40",
      trend: "down",
    },
    {
      crop: "Lentil",
      price: 6200,
      unit: "per quintal",
      change: "+150",
      trend: "up",
    },
    {
      crop: "Sugarcane",
      price: 380,
      unit: "per quintal",
      change: "0",
      trend: "stable",
    },
    {
      crop: "Potato",
      price: 1100,
      unit: "per quintal",
      change: "-30",
      trend: "down",
    },
  ],
  Punjab: [
    {
      crop: "Wheat",
      price: 2250,
      unit: "per quintal",
      change: "+60",
      trend: "up",
    },
    {
      crop: "Rice (Basmati)",
      price: 4800,
      unit: "per quintal",
      change: "+300",
      trend: "up",
    },
    {
      crop: "Cotton",
      price: 7200,
      unit: "per quintal",
      change: "-100",
      trend: "down",
    },
    {
      crop: "Maize",
      price: 1900,
      unit: "per quintal",
      change: "+50",
      trend: "up",
    },
    {
      crop: "Sunflower",
      price: 5100,
      unit: "per quintal",
      change: "+80",
      trend: "up",
    },
    {
      crop: "Mustard",
      price: 5300,
      unit: "per quintal",
      change: "-60",
      trend: "down",
    },
  ],
  Maharashtra: [
    {
      crop: "Soybean",
      price: 4600,
      unit: "per quintal",
      change: "+180",
      trend: "up",
    },
    {
      crop: "Cotton",
      price: 7400,
      unit: "per quintal",
      change: "+200",
      trend: "up",
    },
    {
      crop: "Onion",
      price: 3200,
      unit: "per quintal",
      change: "+400",
      trend: "up",
    },
    {
      crop: "Tomato",
      price: 2800,
      unit: "per quintal",
      change: "-300",
      trend: "down",
    },
    {
      crop: "Sugarcane",
      price: 400,
      unit: "per quintal",
      change: "+10",
      trend: "up",
    },
    {
      crop: "Tur Dal",
      price: 8200,
      unit: "per quintal",
      change: "+250",
      trend: "up",
    },
  ],
  Haryana: [
    {
      crop: "Wheat",
      price: 2200,
      unit: "per quintal",
      change: "+55",
      trend: "up",
    },
    {
      crop: "Rice",
      price: 3300,
      unit: "per quintal",
      change: "+100",
      trend: "up",
    },
    {
      crop: "Mustard",
      price: 5500,
      unit: "per quintal",
      change: "+120",
      trend: "up",
    },
    {
      crop: "Bajra",
      price: 2100,
      unit: "per quintal",
      change: "-20",
      trend: "down",
    },
    {
      crop: "Sunflower",
      price: 5000,
      unit: "per quintal",
      change: "+60",
      trend: "up",
    },
    {
      crop: "Cotton",
      price: 7100,
      unit: "per quintal",
      change: "-150",
      trend: "down",
    },
  ],
};

const states = Object.keys(mandiData);

export default function MandiPrices() {
  const [selectedState, setSelectedState] = useState("Uttar Pradesh");
  const [search, setSearch] = useState("");

  const filtered = mandiData[selectedState].filter((d) =>
    d.crop.toLowerCase().includes(search.toLowerCase()),
  );

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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
            "radial-gradient(circle,rgba(245,158,11,0.07) 0%,transparent 70%)",
          top: "-150px",
          right: "-150px",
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
        <div style={{ marginBottom: "36px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              background: "rgba(245,158,11,0.1)",
              border: "1px solid rgba(245,158,11,0.3)",
              color: "#f59e0b",
              fontSize: "12px",
              fontWeight: 500,
              padding: "5px 14px",
              borderRadius: "999px",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                background: "#f59e0b",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Live Mandi Prices — {today}
          </div>
          <h1
            style={{
              fontSize: "38px",
              fontWeight: 900,
              letterSpacing: "-1.2px",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg,#f59e0b,#fbbf24)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Mandi
            </span>{" "}
            Price Tracker
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)" }}>
            Today's wholesale market prices for all major crops across India.
          </p>
        </div>

        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: "12px",
            marginBottom: "28px",
            flexWrap: "wrap",
          }}
        >
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Search crop..."
            style={{
              flex: 1,
              minWidth: "200px",
              padding: "11px 16px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "10px",
              color: "#fff",
              fontSize: "14px",
              fontFamily: "'Inter',sans-serif",
              outline: "none",
            }}
          />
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

        {/* Table */}
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: "20px",
            overflow: "hidden",
          }}
        >
          {/* Table Header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1.5fr 1fr 1fr",
              padding: "14px 24px",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(255,255,255,0.03)",
            }}
          >
            {["Crop", "Price (₹)", "Change", "Trend"].map((h) => (
              <span
                key={h}
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.35)",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                {h}
              </span>
            ))}
          </div>

          {/* Rows */}
          {filtered.map((item, i) => (
            <div
              key={i}
              style={{
                display: "grid",
                gridTemplateColumns: "2fr 1.5fr 1fr 1fr",
                padding: "18px 24px",
                borderBottom:
                  i < filtered.length - 1
                    ? "1px solid rgba(255,255,255,0.04)"
                    : "none",
                alignItems: "center",
                transition: "background 0.15s",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "10px" }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    background: "rgba(245,158,11,0.1)",
                    borderRadius: "9px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                  }}
                >
                  🌾
                </div>
                <span
                  style={{ fontSize: "15px", fontWeight: 600, color: "#fff" }}
                >
                  {item.crop}
                </span>
              </div>
              <div>
                <span
                  style={{ fontSize: "18px", fontWeight: 800, color: "#fff" }}
                >
                  ₹{item.price.toLocaleString()}
                </span>
                <span
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.3)",
                    marginLeft: "6px",
                  }}
                >
                  {item.unit}
                </span>
              </div>
              <div
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color:
                    item.trend === "up"
                      ? "#4ade80"
                      : item.trend === "down"
                        ? "#f87171"
                        : "#fbbf24",
                }}
              >
                {item.trend === "up" ? "+" : ""}
                {item.change !== "0"
                  ? `₹${Math.abs(Number(item.change))}`
                  : "—"}
              </div>
              <div>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    padding: "4px 12px",
                    borderRadius: "999px",
                    background:
                      item.trend === "up"
                        ? "rgba(74,222,128,0.1)"
                        : item.trend === "down"
                          ? "rgba(248,113,113,0.1)"
                          : "rgba(251,191,36,0.1)",
                    color:
                      item.trend === "up"
                        ? "#4ade80"
                        : item.trend === "down"
                          ? "#f87171"
                          : "#fbbf24",
                    border: `1px solid ${item.trend === "up" ? "rgba(74,222,128,0.3)" : item.trend === "down" ? "rgba(248,113,113,0.3)" : "rgba(251,191,36,0.3)"}`,
                  }}
                >
                  {item.trend === "up"
                    ? "▲ Rising"
                    : item.trend === "down"
                      ? "▼ Falling"
                      : "● Stable"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.2)",
            marginTop: "16px",
            textAlign: "center",
          }}
        >
          * Prices are indicative wholesale rates. Actual mandi prices may vary.
        </p>
      </div>
    </div>
  );
}
