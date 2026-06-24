import Link from "next/link";

export default function Home() {
  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        background: "#0a0f0a",
        minHeight: "100vh",
      }}
    >
      {/* Background Orbs */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(34,197,94,0.18) 0%, transparent 70%)",
          top: "-150px",
          left: "-150px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16,185,129,0.12) 0%, transparent 70%)",
          top: "300px",
          right: "-100px",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(134,239,172,0.08) 0%, transparent 70%)",
          top: "700px",
          left: "100px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Navbar */}
        <nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 0",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                fontWeight: 700,
                background: "linear-gradient(90deg,#4ade80,#22c55e,#86efac)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              KisanSaathi
            </span>
          </div>
          <div style={{ display: "flex", gap: "28px" }}>
            {["Features", "Mandi", "Weather", "Schemes"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                style={{
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.5)",
                  textDecoration: "none",
                }}
              >
                {item}
              </Link>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px" }}>
            <Link
              href="/login"
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.7)",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                padding: "8px 18px",
                borderRadius: "8px",
                textDecoration: "none",
              }}
            >
              Sign in
            </Link>
            <Link
              href="/register"
              style={{
                fontSize: "13px",
                color: "#fff",
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                border: "none",
                padding: "8px 18px",
                borderRadius: "8px",
                textDecoration: "none",
                fontWeight: 600,
                boxShadow: "0 0 20px rgba(34,197,94,0.4)",
              }}
            >
              Get Started
            </Link>
          </div>
        </nav>

        {/* Hero Section */}
        <div style={{ textAlign: "center", padding: "80px 0 60px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "7px",
              background: "rgba(34,197,94,0.1)",
              border: "1px solid rgba(34,197,94,0.3)",
              color: "#4ade80",
              fontSize: "12px",
              fontWeight: 500,
              padding: "6px 16px",
              borderRadius: "999px",
              marginBottom: "24px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                background: "#4ade80",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Powered by Gemini AI — Free to use
          </div>

          <h1
            style={{
              fontSize: "clamp(40px, 7vw, 72px)",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-3px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                background:
                  "linear-gradient(135deg,#4ade80 0%,#22c55e 40%,#86efac 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Farm Smarter,
            </span>
            <br />
            <span style={{ color: "#fff" }}>Not Harder.</span>
          </h1>

          <p
            style={{
              fontSize: "17px",
              color: "rgba(255,255,255,0.5)",
              lineHeight: 1.7,
              maxWidth: "500px",
              margin: "0 auto 36px",
            }}
          >
            AI crop disease detection, live mandi prices, weather alerts, and
            government schemes — all in one platform built for India&apos;s
            farmers.
          </p>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/crop-disease"
              style={{
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                color: "#fff",
                border: "none",
                padding: "15px 32px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 700,
                textDecoration: "none",
                boxShadow: "0 0 30px rgba(34,197,94,0.5)",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              🌿 Scan Your Crop Free
            </Link>
            <Link
              href="/mandi-prices"
              style={{
                background: "rgba(255,255,255,0.04)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.15)",
                padding: "15px 32px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              View Mandi Prices →
            </Link>
          </div>

          {/* Social Proof */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "8px",
              marginTop: "28px",
            }}
          >
            <div style={{ display: "flex" }}>
              {[
                ["R", "#166534", "#4ade80"],
                ["M", "#1e3a5f", "#60a5fa"],
                ["S", "#3b1f6e", "#a78bfa"],
                ["P", "#4a1942", "#f0abfc"],
              ].map(([l, bg, c]) => (
                <div
                  key={l}
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "50%",
                    background: bg,
                    color: c,
                    border: "2px solid #0a0f0a",
                    marginLeft: "-8px",
                    fontSize: "10px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {l}
                </div>
              ))}
            </div>
            <span
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.4)",
                marginLeft: "8px",
              }}
            >
              Trusted by <strong style={{ color: "#4ade80" }}>50,000+</strong>{" "}
              farmers across India
            </span>
          </div>
        </div>

        {/* Stats */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "1px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "60px",
          }}
        >
          {[
            ["50K+", "Farmers registered"],
            ["98%", "AI accuracy rate"],
            ["500+", "Mandis connected"],
          ].map(([n, l]) => (
            <div
              key={l}
              style={{
                background: "#0a0f0a",
                padding: "28px",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "32px",
                  fontWeight: 900,
                  background: "linear-gradient(135deg,#4ade80,#22c55e)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-1px",
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: "6px",
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div style={{ marginBottom: "24px" }}>
          <p
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "#4ade80",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginBottom: "8px",
            }}
          >
            Everything you need
          </p>
          <h2
            style={{
              fontSize: "32px",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-1px",
              marginBottom: "8px",
            }}
          >
            Built for every farmer
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "28px",
            }}
          >
            From AI diagnostics to real-time prices — we&apos;ve got you
            covered.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
            marginBottom: "50px",
          }}
        >
          {[
            {
              icon: "🔬",
              title: "Crop Disease Detection",
              desc: "Upload a photo. Gemini AI identifies disease and gives step-by-step treatment instantly.",
              badge: "AI Powered",
              badgeColor: "#4ade80",
              badgeBg: "rgba(34,197,94,0.15)",
              badgeBorder: "rgba(34,197,94,0.3)",
              linkColor: "#4ade80",
              href: "/crop-disease",
            },
            {
              icon: "📊",
              title: "Live Mandi Prices",
              desc: "Real-time prices from 500+ mandis. Compare markets and sell at the right time.",
              badge: "Live",
              badgeColor: "#fbbf24",
              badgeBg: "rgba(251,191,36,0.15)",
              badgeBorder: "rgba(251,191,36,0.3)",
              linkColor: "#fbbf24",
              href: "/mandi-prices",
            },
            {
              icon: "🌤️",
              title: "Weather Forecasts",
              desc: "7-day weather alerts for sowing, irrigation, and harvest planning.",
              badge: "Hyperlocal",
              badgeColor: "#60a5fa",
              badgeBg: "rgba(96,165,250,0.15)",
              badgeBorder: "rgba(96,165,250,0.3)",
              linkColor: "#60a5fa",
              href: "/weather",
            },
            {
              icon: "📋",
              title: "Government Schemes",
              desc: "PM Kisan, crop insurance, subsidies — discover every scheme you qualify for.",
              badge: "Updated",
              badgeColor: "#a78bfa",
              badgeBg: "rgba(167,139,250,0.15)",
              badgeBorder: "rgba(167,139,250,0.3)",
              linkColor: "#a78bfa",
              href: "/schemes",
            },
          ].map((f) => (
            <Link
              key={f.title}
              href={f.href}
              style={{
                textDecoration: "none",
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                padding: "24px",
                display: "block",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "14px",
                }}
              >
                <div style={{ fontSize: "24px" }}>{f.icon}</div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 600,
                    padding: "3px 9px",
                    borderRadius: "999px",
                    background: f.badgeBg,
                    color: f.badgeColor,
                    border: `1px solid ${f.badgeBorder}`,
                  }}
                >
                  {f.badge}
                </span>
              </div>
              <div
                style={{
                  fontSize: "15px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "8px",
                }}
              >
                {f.title}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.45)",
                  lineHeight: 1.6,
                }}
              >
                {f.desc}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: f.linkColor,
                  marginTop: "14px",
                }}
              >
                Explore →
              </div>
            </Link>
          ))}
        </div>

        {/* Live Data Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "16px",
            marginBottom: "50px",
          }}
        >
          {/* Mandi Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "22px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <span
                style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}
              >
                Today&apos;s Prices
              </span>
              <span
                style={{
                  fontSize: "10px",
                  fontWeight: 600,
                  background: "rgba(34,197,94,0.15)",
                  color: "#4ade80",
                  border: "1px solid rgba(34,197,94,0.3)",
                  padding: "3px 8px",
                  borderRadius: "999px",
                }}
              >
                ● Live
              </span>
            </div>
            {[
              ["Wheat", "₹2,275", "+1.2%"],
              ["Basmati Rice", "₹3,890", "+0.8%"],
              ["Mustard", "₹5,410", "+2.1%"],
              ["Maize", "₹1,940", "+0.5%"],
            ].map(([c, p, ch]) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "9px 0",
                  borderBottom: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span
                  style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}
                >
                  {c}
                </span>
                <div>
                  <span
                    style={{ fontSize: "13px", fontWeight: 700, color: "#fff" }}
                  >
                    {p}
                  </span>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#4ade80",
                      fontWeight: 600,
                      marginLeft: "6px",
                    }}
                  >
                    ▲{ch}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Weather Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              padding: "22px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <span
                style={{ fontSize: "14px", fontWeight: 700, color: "#fff" }}
              >
                Weather
              </span>
              <span
                style={{ fontSize: "11px", color: "rgba(255,255,255,0.3)" }}
              >
                Patna, Bihar
              </span>
            </div>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: "40px" }}>☀️</div>
              <div
                style={{
                  fontSize: "48px",
                  fontWeight: 900,
                  color: "#fff",
                  letterSpacing: "-2px",
                  margin: "6px 0 4px",
                }}
              >
                33°C
              </div>
              <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
                Clear skies · Humidity 62%
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "#4ade80",
                  fontWeight: 600,
                  marginTop: "6px",
                }}
              >
                Good day for irrigation
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,1fr)",
                  gap: "6px",
                  marginTop: "14px",
                }}
              >
                {[
                  ["Thu", "35°"],
                  ["Fri", "31°"],
                  ["Sat", "28°"],
                  ["Sun", "29°"],
                ].map(([d, t]) => (
                  <div
                    key={d}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "8px",
                      padding: "8px 4px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "10px",
                        color: "rgba(255,255,255,0.35)",
                      }}
                    >
                      {d}
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#fff",
                        marginTop: "3px",
                      }}
                    >
                      {t}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          style={{
            background:
              "linear-gradient(135deg,rgba(34,197,94,0.15),rgba(16,185,129,0.1))",
            border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: "20px",
            padding: "52px",
            textAlign: "center",
            marginBottom: "40px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: "400px",
              height: "400px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle,rgba(34,197,94,0.1) 0%,transparent 70%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              pointerEvents: "none",
            }}
          />
          <h2
            style={{
              fontSize: "34px",
              fontWeight: 900,
              color: "#fff",
              letterSpacing: "-1px",
              marginBottom: "12px",
              position: "relative",
            }}
          >
            Start farming smarter today.
          </h2>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.5)",
              marginBottom: "28px",
              lineHeight: 1.6,
              position: "relative",
            }}
          >
            Free forever. No credit card needed.
            <br />
            Join 50,000+ farmers already on KisanSaathi.
          </p>
          <Link
            href="/register"
            style={{
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              color: "#fff",
              border: "none",
              padding: "15px 36px",
              borderRadius: "12px",
              fontSize: "15px",
              fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 0 30px rgba(34,197,94,0.5)",
              position: "relative",
              display: "inline-block",
            }}
          >
            Create Free Account →
          </Link>
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            padding: "24px 0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: "14px",
              fontWeight: 700,
              background: "linear-gradient(90deg,#4ade80,#22c55e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            🌱 KisanSaathi
          </span>
          <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.25)" }}>
            © 2025 KisanSaathi · Made for India&apos;s farmers
          </span>
        </div>
      </div>
    </div>
  );
}
