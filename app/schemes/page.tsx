"use client";
import { useState } from "react";
import Link from "next/link";

const schemes = [
  {
    id: 1,
    name: "PM Kisan Samman Nidhi",
    shortName: "PM-KISAN",
    icon: "🏛️",
    amount: "₹6,000/year",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
    category: "Financial Aid",
    status: "Active",
    desc: "Direct income support of ₹6,000 per year to all farmer families across India in 3 installments of ₹2,000 each.",
    eligibility: [
      "Must own cultivable land",
      "Family income below tax bracket",
      "Valid Aadhaar card required",
      "Active bank account linked",
    ],
    benefits: [
      "₹2,000 every 4 months",
      "Direct bank transfer",
      "No middlemen",
      "All farmer categories covered",
    ],
    documents: [
      "Aadhaar Card",
      "Land Records (Khatauni)",
      "Bank Passbook",
      "Mobile Number",
    ],
    link: "https://pmkisan.gov.in",
    installment: "Next installment: August 2025",
  },
  {
    id: 2,
    name: "Kisan Credit Card",
    shortName: "KCC",
    icon: "💳",
    amount: "Up to ₹3 Lakh",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    border: "rgba(34,197,94,0.2)",
    category: "Credit",
    status: "Active",
    desc: "Provides farmers with affordable credit for agricultural needs including seeds, fertilizers, and equipment at low interest rates.",
    eligibility: [
      "All farmers — individual/joint",
      "Tenant farmers eligible",
      "SHGs and JLGs covered",
      "Age: 18-75 years",
    ],
    benefits: [
      "Credit up to ₹3 lakh",
      "Interest rate 4% p.a.",
      "Flexible repayment",
      "Insurance coverage included",
    ],
    documents: [
      "Aadhaar Card",
      "Land Records",
      "Passport Photo",
      "Bank Account Details",
    ],
    link: "https://www.nabard.org",
    installment: "Apply at nearest bank branch",
  },
  {
    id: 3,
    name: "Pradhan Mantri Fasal Bima Yojana",
    shortName: "PMFBY",
    icon: "🛡️",
    amount: "Full Crop Coverage",
    color: "#60a5fa",
    bg: "rgba(96,165,250,0.08)",
    border: "rgba(96,165,250,0.2)",
    category: "Insurance",
    status: "Active",
    desc: "Comprehensive crop insurance scheme protecting farmers against financial losses due to natural calamities, pests and diseases.",
    eligibility: [
      "All farmers growing notified crops",
      "Loanee farmers compulsory",
      "Non-loanee farmers voluntary",
      "Tenant farmers included",
    ],
    benefits: [
      "Premium: only 2% for Kharif",
      "1.5% for Rabi crops",
      "Full sum insured coverage",
      "Quick claim settlement",
    ],
    documents: [
      "Aadhaar Card",
      "Bank Account",
      "Land Records",
      "Sowing Certificate",
    ],
    link: "https://pmfby.gov.in",
    installment: "Kharif enrollment: July 31",
  },
  {
    id: 4,
    name: "Soil Health Card Scheme",
    shortName: "SHC",
    icon: "🌱",
    amount: "Free Testing",
    color: "#a78bfa",
    bg: "rgba(167,139,250,0.08)",
    border: "rgba(167,139,250,0.2)",
    category: "Advisory",
    status: "Active",
    desc: "Provides farmers with soil health cards showing soil nutrient status and recommendations for appropriate dosage of nutrients.",
    eligibility: [
      "All farmers with agricultural land",
      "No income restriction",
      "Both irrigated and rainfed farmers",
      "Available in all states",
    ],
    benefits: [
      "Free soil testing",
      "Nutrient recommendations",
      "Fertilizer guidance",
      "Crop-wise advice",
    ],
    documents: ["Aadhaar Card", "Land Records", "Mobile Number"],
    link: "https://soilhealth.dac.gov.in",
    installment: "Visit nearest KVK or Agriculture Dept",
  },
  {
    id: 5,
    name: "PM Krishi Sinchayee Yojana",
    shortName: "PMKSY",
    icon: "💧",
    amount: "Subsidy on Equipment",
    color: "#34d399",
    bg: "rgba(52,211,153,0.08)",
    border: "rgba(52,211,153,0.2)",
    category: "Irrigation",
    status: "Active",
    desc: "Aims to improve farm productivity and ensure better utilization of resources by providing micro-irrigation subsidy to farmers.",
    eligibility: [
      "All farmers with land",
      "Small & marginal priority",
      "Group farming eligible",
      "All states covered",
    ],
    benefits: [
      "55% subsidy for small farmers",
      "45% for large farmers",
      "Drip & sprinkler systems",
      "Water conservation support",
    ],
    documents: [
      "Aadhaar Card",
      "Land Records",
      "Bank Account",
      "Quotation from vendor",
    ],
    link: "https://pmksy.gov.in",
    installment: "Apply through state agriculture dept",
  },
  {
    id: 6,
    name: "National Agriculture Market",
    shortName: "eNAM",
    icon: "🏪",
    amount: "Better Market Price",
    color: "#fb923c",
    bg: "rgba(251,146,60,0.08)",
    border: "rgba(251,146,60,0.2)",
    category: "Market",
    status: "Active",
    desc: "Online trading platform for agricultural commodities allowing farmers to sell produce across India at better prices.",
    eligibility: [
      "All registered farmers",
      "Any crop producer",
      "FPO members eligible",
      "Pan-India access",
    ],
    benefits: [
      "Pan-India market access",
      "Better price discovery",
      "Reduced commission",
      "Online payment",
    ],
    documents: [
      "Aadhaar Card",
      "Bank Account",
      "Mobile Number",
      "Mandi Registration",
    ],
    link: "https://enam.gov.in",
    installment: "Register at local APMC mandi",
  },
];

const categories = [
  "All",
  "Financial Aid",
  "Credit",
  "Insurance",
  "Advisory",
  "Irrigation",
  "Market",
];

export default function SchemesPage() {
  const [selected, setSelected] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = schemes.filter((s) => {
    const matchCat = activeCategory === "All" || s.category === activeCategory;
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.shortName.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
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
            "radial-gradient(circle,rgba(167,139,250,0.07) 0%,transparent 70%)",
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
          maxWidth: "1100px",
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
              background: "rgba(167,139,250,0.1)",
              border: "1px solid rgba(167,139,250,0.3)",
              color: "#a78bfa",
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
                background: "#a78bfa",
                borderRadius: "50%",
                display: "inline-block",
              }}
            />
            Government Schemes 2024-25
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
                background: "linear-gradient(135deg,#a78bfa,#c4b5fd)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Sarkari
            </span>{" "}
            Yojnayein
          </h1>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)" }}>
            All government schemes for farmers — eligibility, benefits & how to
            apply.
          </p>
        </div>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search schemes..."
          style={{
            width: "100%",
            padding: "12px 18px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            color: "#fff",
            fontSize: "14px",
            fontFamily: "'Inter',sans-serif",
            outline: "none",
            marginBottom: "16px",
            boxSizing: "border-box",
          }}
        />

        {/* Category Filter */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            marginBottom: "28px",
            flexWrap: "wrap",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: "7px 16px",
                borderRadius: "999px",
                border: `1px solid ${activeCategory === cat ? "rgba(167,139,250,0.5)" : "rgba(255,255,255,0.08)"}`,
                background:
                  activeCategory === cat
                    ? "rgba(167,139,250,0.15)"
                    : "rgba(255,255,255,0.03)",
                color:
                  activeCategory === cat ? "#a78bfa" : "rgba(255,255,255,0.45)",
                fontSize: "13px",
                fontWeight: activeCategory === cat ? 600 : 400,
                cursor: "pointer",
                fontFamily: "'Inter',sans-serif",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: selected ? "1fr 1fr" : "repeat(3,1fr)",
            gap: "16px",
          }}
        >
          {/* Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: selected ? "1fr" : "repeat(3,1fr)",
              gap: "16px",
              gridColumn: selected ? "1" : "1 / -1",
            }}
          >
            {filtered.map((scheme) => (
              <div
                key={scheme.id}
                onClick={() =>
                  setSelected(selected?.id === scheme.id ? null : scheme)
                }
                style={{
                  background:
                    selected?.id === scheme.id
                      ? scheme.bg
                      : "rgba(255,255,255,0.02)",
                  border: `1px solid ${selected?.id === scheme.id ? scheme.border : "rgba(255,255,255,0.07)"}`,
                  borderRadius: "20px",
                  padding: "24px",
                  cursor: "pointer",
                  transition: "all 0.2s",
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
                  <div style={{ fontSize: "32px" }}>{scheme.icon}</div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-end",
                      gap: "6px",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 600,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        background: "rgba(34,197,94,0.1)",
                        color: "#4ade80",
                        border: "1px solid rgba(34,197,94,0.2)",
                      }}
                    >
                      ● {scheme.status}
                    </span>
                    <span
                      style={{
                        fontSize: "10px",
                        fontWeight: 600,
                        padding: "3px 10px",
                        borderRadius: "999px",
                        background: `${scheme.color}15`,
                        color: scheme.color,
                        border: `1px solid ${scheme.color}30`,
                      }}
                    >
                      {scheme.category}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    display: "inline-block",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "6px",
                    padding: "3px 8px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color: "rgba(255,255,255,0.4)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {scheme.shortName}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: "#fff",
                    marginBottom: "8px",
                    lineHeight: 1.4,
                  }}
                >
                  {scheme.name}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.6,
                    marginBottom: "14px",
                  }}
                >
                  {scheme.desc.substring(0, 80)}...
                </p>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 700,
                      color: scheme.color,
                    }}
                  >
                    {scheme.amount}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: scheme.color,
                      fontWeight: 600,
                    }}
                  >
                    View Details →
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Detail Panel */}
          {selected && (
            <div
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "20px",
                padding: "28px",
                height: "fit-content",
                position: "sticky",
                top: "80px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "20px",
                }}
              >
                <div style={{ fontSize: "36px" }}>{selected.icon}</div>
                <button
                  onClick={() => setSelected(null)}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "6px 12px",
                    color: "rgba(255,255,255,0.5)",
                    cursor: "pointer",
                    fontFamily: "'Inter',sans-serif",
                    fontSize: "13px",
                  }}
                >
                  ✕ Close
                </button>
              </div>

              <h2
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "#fff",
                  marginBottom: "6px",
                }}
              >
                {selected.name}
              </h2>
              <p
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.4)",
                  marginBottom: "20px",
                  lineHeight: 1.6,
                }}
              >
                {selected.desc}
              </p>

              <div
                style={{
                  background: `${selected.color}10`,
                  border: `1px solid ${selected.color}25`,
                  borderRadius: "10px",
                  padding: "12px 16px",
                  marginBottom: "20px",
                }}
              >
                <p
                  style={{
                    fontSize: "12px",
                    color: "rgba(255,255,255,0.4)",
                    marginBottom: "4px",
                  }}
                >
                  Benefit Amount
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    fontWeight: 800,
                    color: selected.color,
                  }}
                >
                  {selected.amount}
                </p>
                <p
                  style={{
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.3)",
                    marginTop: "4px",
                  }}
                >
                  {selected.installment}
                </p>
              </div>

              {[
                {
                  title: "✅ Eligibility",
                  items: selected.eligibility,
                  color: "#4ade80",
                },
                {
                  title: "🎁 Benefits",
                  items: selected.benefits,
                  color: "#60a5fa",
                },
                {
                  title: "📄 Documents Required",
                  items: selected.documents,
                  color: "#fbbf24",
                },
              ].map((section) => (
                <div key={section.title} style={{ marginBottom: "18px" }}>
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 600,
                      color: section.color,
                      marginBottom: "10px",
                    }}
                  >
                    {section.title}
                  </p>
                  {section.items.map((item: string, i: number) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "6px",
                      }}
                    >
                      <div
                        style={{
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: section.color,
                          flexShrink: 0,
                        }}
                      />
                      <span
                        style={{
                          fontSize: "13px",
                          color: "rgba(255,255,255,0.5)",
                        }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              ))}

              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  textAlign: "center",
                  background: `linear-gradient(135deg,${selected.color},${selected.color}cc)`,
                  color: "#fff",
                  padding: "13px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 700,
                  marginTop: "8px",
                }}
              >
                Apply Now — Official Website →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
