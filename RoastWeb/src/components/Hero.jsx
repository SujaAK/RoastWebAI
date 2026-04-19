import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
 
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
 
const isValidUrl = (str) => {
  try {
    const url = new URL(str.startsWith("http") ? str : `https://${str}`);
    return url.hostname.includes(".");
  } catch {
    return false;
  }
};
 
const HeroSection = () => {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [loading, setLoading] = useState(false);
  const [urlError, setUrlError] = useState("");
  const navigate = useNavigate();
 
  const handleSubmit = async () => {
    setUrlError("");
 
    if (!email) {
      alert("Please enter your email address.");
      return;
    }
 
    if (!website || !isValidUrl(website)) {
      setUrlError("Please enter a valid URL (e.g. https://yoursite.com)");
      return;
    }
 
    const normalizedUrl = website.startsWith("http") ? website : `https://${website}`;
    setLoading(true);
 
    try {
      await fetch(`${API_BASE}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
 
      const roastRes = await fetch(`${API_BASE}/api/roast`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: normalizedUrl }),
      });
 
      if (!roastRes.ok) throw new Error("Failed to fetch roast response.");
 
      const data = await roastRes.json();
 
      setEmail("");
      setWebsite("");
 
      navigate("/result", {
        state: { roast: data.parsedRoast, website: normalizedUrl },
      });
    } catch (error) {
      console.error("Error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
 
  return (
    <section
      className="relative overflow-hidden py-28 px-6 sm:px-12 lg:px-24 text-center min-h-[700px] flex flex-col items-center justify-center"
      style={{
        background: "linear-gradient(160deg, #0a0a0f 0%, #0f0a1a 40%, #130a0a 100%)",
        fontFamily: "'Syne', sans-serif",
      }}
    >
      {/* Animated background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #ff4500 0%, transparent 70%)",
            top: "-150px",
            left: "-100px",
            animation: "pulse 4s ease-in-out infinite",
          }}
        />
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)",
            bottom: "-100px",
            right: "-80px",
            animation: "pulse 5s ease-in-out infinite 1s",
          }}
        />
        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>
 
      <div className="relative z-10 w-full max-w-3xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 text-sm font-medium tracking-widest uppercase">
          <span>🔥</span> AI-Powered Website Roaster
        </div>
 
        {/* Headline */}
        <h1
          className="text-5xl sm:text-7xl font-black mb-6 leading-none tracking-tight"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #ff6b35 50%, #ff0000 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          You Built It.
          <br />
          We'll Break It.
        </h1>
 
        <p className="text-gray-400 text-lg sm:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
          Drop your URL. Get a <span className="text-orange-400 font-semibold">brutally honest</span> AI critique across design, SEO, performance, and more. Free. Instant. Savage.
        </p>
 
        {/* Form */}
        <div className="flex flex-col gap-4 w-full max-w-lg mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            className="w-full rounded-xl py-4 px-5 text-base text-white placeholder-gray-600 disabled:opacity-50 focus:outline-none transition"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              backdropFilter: "blur(12px)",
            }}
            onFocus={(e) => (e.target.style.borderColor = "rgba(255,107,53,0.5)")}
            onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.1)")}
          />
 
          <div className="flex flex-col gap-1">
            <input
              type="text"
              placeholder="https://yourwebsite.com"
              value={website}
              onChange={(e) => { setWebsite(e.target.value); setUrlError(""); }}
              disabled={loading}
              className="w-full rounded-xl py-4 px-5 text-base text-white placeholder-gray-600 disabled:opacity-50 focus:outline-none transition"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: `1px solid ${urlError ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.1)"}`,
                backdropFilter: "blur(12px)",
              }}
              onFocus={(e) => (e.target.style.borderColor = urlError ? "rgba(239,68,68,0.6)" : "rgba(255,107,53,0.5)")}
              onBlur={(e) => (e.target.style.borderColor = urlError ? "rgba(239,68,68,0.6)" : "rgba(255,255,255,0.1)")}
            />
            {urlError && <p className="text-red-400 text-sm text-left px-1">{urlError}</p>}
          </div>
 
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="relative w-full rounded-xl py-4 px-8 text-white font-bold text-lg overflow-hidden transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            style={{
              background: loading
                ? "rgba(255,107,53,0.4)"
                : "linear-gradient(135deg, #ff4500, #ff6b35, #c2410c)",
              boxShadow: loading ? "none" : "0 0 30px rgba(255,69,0,0.4)",
            }}
            onMouseEnter={(e) => {
              if (!loading) e.target.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
            }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Roasting your site… (~30s)
              </span>
            ) : (
              "Roast My Website 🔥"
            )}
          </button>
 
          <p className="text-gray-600 text-sm">
            100% free · No signup · Results in ~30 seconds
          </p>
        </div>
 
        {/* Stats row */}
        <div className="mt-16 flex flex-col sm:flex-row justify-center gap-8 sm:gap-16">
          {[
            { value: "5", label: "Categories Analyzed" },
            { value: "AI", label: "Powered Critique" },
            { value: "0$", label: "Cost to You" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-black text-orange-400">{value}</div>
              <div className="text-gray-500 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
 
      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.15; }
          50% { transform: scale(1.1); opacity: 0.25; }
        }
      `}</style>
    </section>
  );
};
 
export default HeroSection;