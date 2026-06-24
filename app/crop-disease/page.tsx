"use client";
import { useState, useRef } from "react";
import Link from "next/link";

export default function CropDiseasePage() {
  const [image, setImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => setImage(e.target?.result as string);
    reader.readAsDataURL(file);
    setResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const analyze = async () => {
    if (!image) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/crop-disease", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image }),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      setResult({ error: "Something went wrong. Please try again." });
    }
    setLoading(false);
  };

  const severityColor = (s: string) => {
    if (!s) return "#4ade80";
    const sl = s.toLowerCase();
    if (sl.includes("high") || sl.includes("severe")) return "#f87171";
    if (sl.includes("medium") || sl.includes("moderate")) return "#fbbf24";
    return "#4ade80";
  };

  return (
    <div
      style={{
        background: "#0a0f0a",
        minHeight: "100vh",
        fontFamily: "'Inter', sans-serif",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG Orbs */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle,rgba(34,197,94,0.15) 0%,transparent 70%)",
          top: "-100px",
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
            "radial-gradient(circle,rgba(16,185,129,0.1) 0%,transparent 70%)",
          top: "400px",
          right: "-100px",
          pointerEvents: "none",
        }}
      />

      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "18px 48px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          position: "relative",
          zIndex: 10,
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
              width: "30px",
              height: "30px",
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              borderRadius: "7px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "15px",
            }}
          >
            🌱
          </div>
          <span
            style={{
              fontSize: "15px",
              fontWeight: 700,
              background: "linear-gradient(90deg,#4ade80,#22c55e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            KisanSaathi
          </span>
        </Link>
        <div style={{ display: "flex", gap: "20px" }}>
          {[
            ["Mandi Prices", "/mandi-prices"],
            ["Weather", "/weather"],
            ["Schemes", "/schemes"],
          ].map(([n, h]) => (
            <Link
              key={n}
              href={h}
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.5)",
                textDecoration: "none",
              }}
            >
              {n}
            </Link>
          ))}
        </div>
        <Link
          href="/"
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.6)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            padding: "7px 16px",
            borderRadius: "8px",
            textDecoration: "none",
          }}
        >
          ← Back to Home
        </Link>
      </nav>

      <div
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          padding: "48px 24px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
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
              padding: "5px 14px",
              borderRadius: "999px",
              marginBottom: "18px",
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
            Powered by Gemini AI
          </div>
          <h1
            style={{
              fontSize: "42px",
              fontWeight: 900,
              letterSpacing: "-1.5px",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg,#4ade80,#22c55e,#86efac)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Crop Disease
            </span>{" "}
            Detection
          </h1>
          <p
            style={{
              fontSize: "16px",
              color: "rgba(255,255,255,0.45)",
              maxWidth: "480px",
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Upload a photo of your crop. Our AI will instantly identify the
            disease and provide treatment guidance.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: image ? "1fr 1fr" : "1fr",
            gap: "20px",
            transition: "all 0.3s",
          }}
        >
          {/* Upload Card */}
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${dragOver ? "rgba(34,197,94,0.6)" : "rgba(255,255,255,0.08)"}`,
              borderRadius: "20px",
              padding: "28px",
              transition: "border-color 0.2s",
            }}
          >
            <h2
              style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "#fff",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span
                style={{
                  background: "rgba(34,197,94,0.15)",
                  border: "1px solid rgba(34,197,94,0.3)",
                  borderRadius: "6px",
                  padding: "4px 10px",
                  fontSize: "12px",
                  color: "#4ade80",
                }}
              >
                Step 1
              </span>
              Upload Crop Photo
            </h2>

            {/* Drop Zone */}
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              style={{
                border: `2px dashed ${dragOver ? "rgba(34,197,94,0.7)" : "rgba(255,255,255,0.12)"}`,
                borderRadius: "14px",
                padding: "36px 20px",
                textAlign: "center",
                cursor: "pointer",
                background: dragOver
                  ? "rgba(34,197,94,0.05)"
                  : "rgba(255,255,255,0.01)",
                transition: "all 0.2s",
                marginBottom: "16px",
              }}
            >
              {image ? (
                <div>
                  <img
                    src={image}
                    alt="crop"
                    style={{
                      maxHeight: "200px",
                      maxWidth: "100%",
                      borderRadius: "10px",
                      objectFit: "cover",
                    }}
                  />
                  <p
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.4)",
                      marginTop: "10px",
                    }}
                  >
                    {fileName}
                  </p>
                </div>
              ) : (
                <div>
                  <div style={{ fontSize: "44px", marginBottom: "12px" }}>
                    📷
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.6)",
                      fontWeight: 500,
                      marginBottom: "6px",
                    }}
                  >
                    Drop your crop photo here
                  </p>
                  <p
                    style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}
                  >
                    or click to browse · JPG, PNG supported
                  </p>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={(e) =>
                e.target.files?.[0] && handleFile(e.target.files[0])
              }
            />

            {image && (
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  onClick={analyze}
                  disabled={loading}
                  style={{
                    flex: 1,
                    background: loading
                      ? "rgba(34,197,94,0.3)"
                      : "linear-gradient(135deg,#22c55e,#16a34a)",
                    color: "#fff",
                    border: "none",
                    padding: "13px",
                    borderRadius: "10px",
                    fontSize: "14px",
                    fontWeight: 700,
                    cursor: loading ? "not-allowed" : "pointer",
                    fontFamily: "'Inter',sans-serif",
                    boxShadow: loading
                      ? "none"
                      : "0 0 24px rgba(34,197,94,0.4)",
                    transition: "all 0.2s",
                  }}
                >
                  {loading ? "🔬 Analyzing..." : "🔬 Analyze Now"}
                </button>
                <button
                  onClick={() => {
                    setImage(null);
                    setResult(null);
                    setFileName("");
                  }}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "rgba(255,255,255,0.6)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    padding: "13px 16px",
                    borderRadius: "10px",
                    fontSize: "13px",
                    cursor: "pointer",
                    fontFamily: "'Inter',sans-serif",
                  }}
                >
                  ✕ Clear
                </button>
              </div>
            )}

            {/* Tips */}
            <div
              style={{
                marginTop: "20px",
                background: "rgba(34,197,94,0.05)",
                border: "1px solid rgba(34,197,94,0.15)",
                borderRadius: "10px",
                padding: "14px",
              }}
            >
              <p
                style={{
                  fontSize: "12px",
                  color: "#4ade80",
                  fontWeight: 600,
                  marginBottom: "8px",
                }}
              >
                📌 Tips for best results
              </p>
              {[
                "Take photo in good daylight",
                "Focus on the affected leaves/stem",
                "Avoid blurry or dark images",
                "Include both healthy & infected parts",
              ].map((t) => (
                <p
                  key={t}
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: "4px",
                  }}
                >
                  • {t}
                </p>
              ))}
            </div>
          </div>

          {/* Result Card */}
          {(result || loading) && (
            <div
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "28px",
              }}
            >
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <span
                  style={{
                    background: "rgba(34,197,94,0.15)",
                    border: "1px solid rgba(34,197,94,0.3)",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    fontSize: "12px",
                    color: "#4ade80",
                  }}
                >
                  Step 2
                </span>
                AI Analysis Result
              </h2>

              {loading && (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: "40px", marginBottom: "16px" }}>
                    🔬
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.5)",
                      marginBottom: "8px",
                    }}
                  >
                    Analyzing your crop...
                  </p>
                  <p
                    style={{ fontSize: "12px", color: "rgba(255,255,255,0.3)" }}
                  >
                    Gemini AI is examining the image
                  </p>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      gap: "6px",
                      marginTop: "20px",
                    }}
                  >
                    {[0, 1, 2].map((i) => (
                      <div
                        key={i}
                        style={{
                          width: "8px",
                          height: "8px",
                          borderRadius: "50%",
                          background: "#4ade80",
                          animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {result && !result.error && (
                <div>
                  {/* Disease Name */}
                  <div
                    style={{
                      background: "rgba(34,197,94,0.08)",
                      border: "1px solid rgba(34,197,94,0.2)",
                      borderRadius: "12px",
                      padding: "16px",
                      marginBottom: "14px",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "11px",
                        color: "rgba(255,255,255,0.4)",
                        marginBottom: "4px",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      Detected Disease
                    </p>
                    <p
                      style={{
                        fontSize: "20px",
                        fontWeight: 800,
                        color: "#fff",
                      }}
                    >
                      {result.disease || "Unknown"}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        marginTop: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      {result.severity && (
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "3px 10px",
                            borderRadius: "999px",
                            background: `${severityColor(result.severity)}20`,
                            color: severityColor(result.severity),
                            border: `1px solid ${severityColor(result.severity)}40`,
                          }}
                        >
                          Severity: {result.severity}
                        </span>
                      )}
                      {result.crop && (
                        <span
                          style={{
                            fontSize: "11px",
                            fontWeight: 600,
                            padding: "3px 10px",
                            borderRadius: "999px",
                            background: "rgba(96,165,250,0.15)",
                            color: "#60a5fa",
                            border: "1px solid rgba(96,165,250,0.3)",
                          }}
                        >
                          Crop: {result.crop}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Symptoms */}
                  {result.symptoms && (
                    <div style={{ marginBottom: "14px" }}>
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "rgba(255,255,255,0.7)",
                          marginBottom: "8px",
                        }}
                      >
                        🔍 Symptoms Identified
                      </p>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.45)",
                          lineHeight: 1.65,
                        }}
                      >
                        {result.symptoms}
                      </p>
                    </div>
                  )}

                  {/* Treatment */}
                  {result.treatment && (
                    <div
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "10px",
                        padding: "14px",
                        marginBottom: "14px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#4ade80",
                          marginBottom: "8px",
                        }}
                      >
                        💊 Recommended Treatment
                      </p>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.65,
                        }}
                      >
                        {result.treatment}
                      </p>
                    </div>
                  )}

                  {/* Prevention */}
                  {result.prevention && (
                    <div
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(255,255,255,0.06)",
                        borderRadius: "10px",
                        padding: "14px",
                      }}
                    >
                      <p
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#fbbf24",
                          marginBottom: "8px",
                        }}
                      >
                        🛡️ Prevention Tips
                      </p>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.5)",
                          lineHeight: 1.65,
                        }}
                      >
                        {result.prevention}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {result?.error && (
                <div style={{ textAlign: "center", padding: "30px 0" }}>
                  <p style={{ fontSize: "14px", color: "#f87171" }}>
                    ❌ {result.error}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* How it works */}
        {!image && (
          <div style={{ marginTop: "48px" }}>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 800,
                color: "#fff",
                textAlign: "center",
                marginBottom: "28px",
                letterSpacing: "-0.5px",
              }}
            >
              How it works
            </h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "14px",
              }}
            >
              {[
                {
                  step: "01",
                  icon: "📷",
                  title: "Upload Photo",
                  desc: "Take a clear photo of the affected crop leaves or stem",
                },
                {
                  step: "02",
                  icon: "🤖",
                  title: "AI Analysis",
                  desc: "Gemini AI scans the image and detects disease patterns",
                },
                {
                  step: "03",
                  icon: "💊",
                  title: "Get Treatment",
                  desc: "Receive instant diagnosis, severity level & treatment plan",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.07)",
                    borderRadius: "14px",
                    padding: "22px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "11px",
                      fontWeight: 700,
                      color: "#4ade80",
                      letterSpacing: "0.08em",
                      marginBottom: "10px",
                    }}
                  >
                    STEP {s.step}
                  </div>
                  <div style={{ fontSize: "30px", marginBottom: "10px" }}>
                    {s.icon}
                  </div>
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: "6px",
                    }}
                  >
                    {s.title}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.4)",
                      lineHeight: 1.6,
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.85)} }`}</style>
    </div>
  );
}
