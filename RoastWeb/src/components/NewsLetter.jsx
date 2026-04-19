import React, { useState } from "react";
 
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
 
const NewsLetter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // 'success' | 'error' | 'already'
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
 
    try {
      const res = await fetch(`${API_BASE}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
 
      if (res.ok) {
        setStatus(data.message?.includes("already") ? "already" : "success");
        if (!data.message?.includes("already")) setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };
 
  return (
    <section
      className="py-12 px-6 sm:px-10 rounded-2xl text-center relative overflow-hidden"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        fontFamily: "'Syne', sans-serif",
      }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, #ff4500 0%, transparent 60%)" }}
      />
      <div className="relative z-10">
        <p className="text-orange-500 text-xs font-bold tracking-widest uppercase mb-3">Newsletter</p>
        <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">Stay in the Loop 🔥</h2>
        <p className="text-gray-500 mb-8 max-w-md mx-auto text-sm sm:text-base">
          Get AI roasting tips, product updates, and web design insights straight to your inbox.
        </p>
 
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row justify-center gap-3 max-w-md mx-auto">
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 px-4 py-3 rounded-xl text-white text-sm placeholder-gray-600 focus:outline-none transition"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          />
          <button
            type="submit"
            className="px-6 py-3 rounded-xl text-white font-bold text-sm transition-all"
            style={{ background: "linear-gradient(135deg, #ff4500, #c2410c)", boxShadow: "0 0 20px rgba(255,69,0,0.3)" }}
          >
            Subscribe
          </button>
        </form>
 
        {status === "success" && <p className="mt-4 text-green-400 text-sm">You're subscribed. Welcome aboard! 🎉</p>}
        {status === "already" && <p className="mt-4 text-yellow-400 text-sm">You're already subscribed.</p>}
        {status === "error" && <p className="mt-4 text-red-400 text-sm">Something went wrong. Try again.</p>}
      </div>
    </section>
  );
};
 
export default NewsLetter;