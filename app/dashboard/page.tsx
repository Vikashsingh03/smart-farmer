"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [userName, setUserName] = useState("Kisan");
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const greeting = () => {
    const h = time.getHours();
    if (h < 12) return "Good Morning";
    if (h < 17) return "Good Afternoon";
    return "Good Evening";
  };

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
  };

  const features = [
    {
      title: "Crop Disease Detection",
      desc: "Upload crop photo, get instant AI diagnosis",
      icon: "🌿",
      link: "/crop-disease",
      color: "#22c55e",
      bg: "rgba(34,197,94,0.08)",
      border: "rgba(34,197,94,0.2)",
      badge: "AI Powered",
    },
    {
      title: "Mandi Prices",
      desc: "Live market prices for all crops today",
      icon: "💰",
      link: "/mandi-prices",
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.08)",
      border: "rgba(245,158,11,0.2)",
      badge: "Live Data",
    },
    {
      title: "Weather Forecast",
      desc: "7-day weather forecast for your location",
      icon: "🌤️",
      link: "/weather",
      color: "#60a5fa",
      bg: "rgba(96,165,250,0.08)",
      border: "rgba(96,165,250,0.2)",
      badge: "7 Days",
    },
    {
      title: "Sarkari Yojnayein",
      desc: "PM Kisan, KCC and all govt schemes",
      icon: "📋",
      link: "/schemes",
      color: "#a78bfa",
      bg: "rgba(167,139,250,0.08)",
      border: "rgba(167,139,250,0.2)",
      badge: "Updated",
    },
  ];

  const stats = [
    { label: "Crops Analyzed", value: "2,400+", icon: "🌾" },
    { label: "Farmers Helped", value: "1,200+", icon: "👨‍🌾" },
    { label: "Diseases Detected", value: "340+", icon: "🔬" },
    { label: "States Covered", value: "18", icon: "🗺️" },
  ];

  return (
    <div
      style={{
        background: "#0a0f0a",
        minHeight: "100vh",
        fontFamily: "'Inter',sans-serif",
        color: "#fff",
      }}
    >
      {/* Glow BG */}
      <div
        style={{
          position: "fixed",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(34,197,94,0.07) 0%,transparent 70%)",
          top: "-200px",
          left: "-200px",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />
      <div
        style={{
          position: "fixed",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(16,185,129,0.06) 0%,transparent 70%)",
          bottom: "-100px",
          right: "-100px",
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

        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)" }}>
            {time.toLocaleTimeString("en-IN", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
          <div
            style={{
              width: "1px",
              height: "20px",
              background: "rgba(255,255,255,0.1)",
            }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(34,197,94,0.1)",
              border: "1px solid rgba(34,197,94,0.2)",
              padding: "6px 14px",
              borderRadius: "999px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                background: "#22c55e",
                borderRadius: "50%",
              }}
            />
            <span
              style={{ fontSize: "13px", color: "#4ade80", fontWeight: 600 }}
            >
              {userName}
            </span>
          </div>
          <button
            onClick={logout}
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "6px 14px",
              borderRadius: "8px",
              cursor: "pointer",
              fontFamily: "'Inter',sans-serif",
            }}
          >
            Logout
          </button>
        </div>
      </nav>

      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "40px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Greeting */}
        <div style={{ marginBottom: "40px" }}>
          <p
            style={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.35)",
              marginBottom: "6px",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            {time.toLocaleDateString("en-IN", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </p>
          <h1
            style={{
              fontSize: "36px",
              fontWeight: 900,
              letterSpacing: "-1px",
              marginBottom: "8px",
            }}
          >
            {greeting()},{" "}
            <span
              style={{
                background: "linear-gradient(135deg,#4ade80,#22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {userName}! 👋
            </span>
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)" }}>
            Here's your farm dashboard — everything you need in one place.
          </p>
        </div>

        {/* Stats Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "14px",
            marginBottom: "36px",
          }}
        >
          {stats.map((s) => (
            <div
              key={s.label}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "16px",
                padding: "20px",
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>
                {s.icon}
              </div>
              <div
                style={{
                  fontSize: "24px",
                  fontWeight: 800,
                  color: "#fff",
                  marginBottom: "2px",
                }}
              >
                {s.value}
              </div>
              <div
                style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Feature Cards */}
        <h2
          style={{
            fontSize: "18px",
            fontWeight: 700,
            color: "rgba(255,255,255,0.7)",
            marginBottom: "16px",
            letterSpacing: "-0.3px",
          }}
        >
          Quick Access
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "16px",
            marginBottom: "36px",
          }}
        >
          {features.map((f) => (
            <Link
              key={f.title}
              href={f.link}
              style={{ textDecoration: "none" }}
            >
              <div
                style={{
                  background: f.bg,
                  border: `1px solid ${f.border}`,
                  borderRadius: "20px",
                  padding: "28px",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    marginBottom: "16px",
                  }}
                >
                  <div style={{ fontSize: "36px" }}>{f.icon}</div>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: 600,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: `${f.color}20`,
                      color: f.color,
                      border: `1px solid ${f.color}40`,
                    }}
                  >
                    {f.badge}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: "6px",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.6,
                  }}
                >
                  {f.desc}
                </p>
                <div
                  style={{
                    marginTop: "16px",
                    fontSize: "13px",
                    color: f.color,
                    fontWeight: 600,
                  }}
                >
                  Open →
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Tip */}
        <div
          style={{
            background: "rgba(34,197,94,0.06)",
            border: "1px solid rgba(34,197,94,0.15)",
            borderRadius: "16px",
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div style={{ fontSize: "28px" }}>💡</div>
          <div>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 600,
                color: "#4ade80",
                marginBottom: "4px",
              }}
            >
              Today's Tip
            </p>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.6,
              }}
            >
              Check your crop leaves early morning for best disease detection
              results. Upload a clear photo in good lighting for accurate AI
              diagnosis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
