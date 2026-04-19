import React from "react";
 
const stats = [
  { value: "5", label: "Roast Categories" },
  { value: "AI", label: "Powered Analysis" },
  { value: "Free", label: "Always" },
];
 
const AboutRoastAI = () => (
  <section
    className="px-6 sm:px-12 lg:px-24 py-24 relative overflow-hidden"
    style={{ fontFamily: "'Syne', sans-serif" }}
  >
    <div
      className="absolute inset-0 opacity-10 pointer-events-none"
      style={{ background: "radial-gradient(ellipse at 70% 50%, #7c3aed 0%, transparent 60%)" }}
    />
 
    <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <div>
        <p className="text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">What is this?</p>
        <h2 className="text-4xl sm:text-5xl font-black text-white mb-6 leading-tight">
          Honest feedback
          <br />
          <span style={{ color: "#ff6b35" }}>your site deserves.</span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg leading-relaxed mb-8">
          RoastAI is your brutally honest design and SEO critic. Paste your website URL and get a savage yet constructive roast of your design, performance, clarity, SEO, and mobile experience.
        </p>
        <p className="text-gray-500 text-sm sm:text-base leading-relaxed">
          No sugarcoating. No fluff. Just straight fire — wrapped in real, actionable advice that actually helps you build better.
        </p>
      </div>
 
      <div className="grid grid-cols-3 gap-4">
        {stats.map(({ value, label }) => (
          <div
            key={label}
            className="p-6 rounded-2xl text-center"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div className="text-3xl sm:text-4xl font-black text-white mb-2">{value}</div>
            <div className="text-gray-500 text-xs sm:text-sm">{label}</div>
          </div>
        ))}
 
        {/* Features list */}
        <div
          className="col-span-3 p-6 rounded-2xl"
          style={{
            background: "rgba(255,69,0,0.05)",
            border: "1px solid rgba(255,69,0,0.15)",
          }}
        >
          <ul className="space-y-3">
            {[
              "UI/UX Design critique",
              "SEO health check",
              "Performance analysis",
              "Mobile responsiveness review",
              "Clarity & messaging feedback",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-300 text-sm">
                <span className="text-orange-500 font-black">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
 
export default AboutRoastAI;
