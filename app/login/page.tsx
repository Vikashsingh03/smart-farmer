"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    state: "",
  });

  const states = [
    "Uttar Pradesh",
    "Bihar",
    "Maharashtra",
    "Punjab",
    "Haryana",
    "Madhya Pradesh",
    "Rajasthan",
    "Gujarat",
    "Karnataka",
    "West Bengal",
  ];

  const handle = (e: any) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    setError("");
    setSuccess("");
    setLoading(true);
    const url = isLogin ? "/api/auth/login" : "/api/auth/register";
    const body = isLogin
      ? { email: form.email, password: form.password }
      : form;

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) return setError(data.error);
    setSuccess(data.message);
    setTimeout(() => router.push("/dashboard"), 1200);
  };

  const inputStyle: any = {
    width: "100%",
    padding: "12px 16px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "14px",
    fontFamily: "'Inter',sans-serif",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div
      style={{
        background: "#0a0f0a",
        minHeight: "100vh",
        fontFamily: "'Inter',sans-serif",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glows */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(34,197,94,0.12) 0%,transparent 70%)",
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
            "radial-gradient(circle,rgba(16,185,129,0.08) 0%,transparent 70%)",
          bottom: "-100px",
          right: "-100px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <Link
            href="/"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                background: "linear-gradient(135deg,#22c55e,#16a34a)",
                borderRadius: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
              }}
            >
              🌱
            </div>
            <span
              style={{
                fontSize: "18px",
                fontWeight: 800,
                background: "linear-gradient(90deg,#4ade80,#22c55e)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              KisanSaathi
            </span>
          </Link>
        </div>

        {/* Card */}
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "24px",
            padding: "36px",
          }}
        >
          {/* Toggle */}
          <div
            style={{
              display: "flex",
              background: "rgba(255,255,255,0.05)",
              borderRadius: "12px",
              padding: "4px",
              marginBottom: "28px",
            }}
          >
            {["Login", "Register"].map((t) => (
              <button
                key={t}
                onClick={() => {
                  setIsLogin(t === "Login");
                  setError("");
                  setSuccess("");
                }}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "9px",
                  border: "none",
                  fontFamily: "'Inter',sans-serif",
                  fontSize: "14px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                  background: (isLogin ? t === "Login" : t === "Register")
                    ? "linear-gradient(135deg,#22c55e,#16a34a)"
                    : "transparent",
                  color: (isLogin ? t === "Login" : t === "Register")
                    ? "#fff"
                    : "rgba(255,255,255,0.4)",
                }}
              >
                {t}
              </button>
            ))}
          </div>

          <h2
            style={{
              fontSize: "22px",
              fontWeight: 800,
              color: "#fff",
              marginBottom: "6px",
            }}
          >
            {isLogin ? "Welcome Back 👋" : "Create Account 🌾"}
          </h2>
          <p
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.4)",
              marginBottom: "24px",
            }}
          >
            {isLogin
              ? "Login to access your farm dashboard"
              : "Join thousands of smart farmers"}
          </p>

          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {!isLogin && (
              <input
                name="name"
                placeholder="Full Name"
                value={form.name}
                onChange={handle}
                style={inputStyle}
              />
            )}
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handle}
              style={inputStyle}
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handle}
              style={inputStyle}
            />

            {!isLogin && (
              <>
                <input
                  name="phone"
                  placeholder="Phone Number (optional)"
                  value={form.phone}
                  onChange={handle}
                  style={inputStyle}
                />
                <select
                  name="state"
                  value={form.state}
                  onChange={handle}
                  style={{ ...inputStyle, appearance: "none" as any }}
                >
                  <option value="" style={{ background: "#0a0f0a" }}>
                    Select Your State
                  </option>
                  {states.map((s) => (
                    <option key={s} value={s} style={{ background: "#0a0f0a" }}>
                      {s}
                    </option>
                  ))}
                </select>
              </>
            )}
          </div>

          {error && (
            <div
              style={{
                marginTop: "14px",
                background: "rgba(248,113,113,0.1)",
                border: "1px solid rgba(248,113,113,0.3)",
                borderRadius: "8px",
                padding: "10px 14px",
                fontSize: "13px",
                color: "#f87171",
              }}
            >
              ❌ {error}
            </div>
          )}
          {success && (
            <div
              style={{
                marginTop: "14px",
                background: "rgba(34,197,94,0.1)",
                border: "1px solid rgba(34,197,94,0.3)",
                borderRadius: "8px",
                padding: "10px 14px",
                fontSize: "13px",
                color: "#4ade80",
              }}
            >
              ✅ {success}
            </div>
          )}

          <button
            onClick={submit}
            disabled={loading}
            style={{
              width: "100%",
              marginTop: "20px",
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              color: "#fff",
              border: "none",
              padding: "14px",
              borderRadius: "10px",
              fontSize: "15px",
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "'Inter',sans-serif",
              boxShadow: "0 0 24px rgba(34,197,94,0.3)",
            }}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login to Dashboard →"
                : "Create My Account →"}
          </button>
        </div>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            fontSize: "13px",
            color: "rgba(255,255,255,0.3)",
          }}
        >
          <Link href="/" style={{ color: "#4ade80", textDecoration: "none" }}>
            ← Back to Home
          </Link>
        </p>
      </div>
    </div>
  );
}
