import React from "react";
 
const steps = [
  {
    number: "01",
    title: "Paste Your URL",
    description: "Enter your website address. No signup, no credit card — just your URL.",
    accent: "#ff4500",
  },
  {
    number: "02",
    title: "AI Roasts It",
    description: "Our AI analyzes design, SEO, clarity, performance, and mobile experience in seconds.",
    accent: "#7c3aed",
  },
  {
    number: "03",
    title: "Improve & Ship",
    description: "Get a full breakdown with actionable suggestions. Fix it. Ship it. Win.",
    accent: "#22c55e",
  },
];
 
const HowItWorksSteps = () => (
  <section
    className="px-6 sm:px-12 lg:px-24 py-24"
    style={{ fontFamily: "'Syne', sans-serif" }}
  >
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">Process</p>
        <h2 className="text-4xl sm:text-5xl font-black text-white">How It Works</h2>
      </div>
 
      <div className="grid gap-6 sm:grid-cols-3">
        {steps.map(({ number, title, description, accent }) => (
          <div
            key={number}
            className="p-8 rounded-2xl relative overflow-hidden transition-all duration-300 group"
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.border = `1px solid ${accent}44`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
            }}
          >
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 blur-2xl pointer-events-none transition-opacity duration-300"
              style={{ background: accent }}
            />
            <div
              className="text-5xl font-black mb-6 opacity-20"
              style={{ color: accent }}
            >
              {number}
            </div>
            <h3 className="text-white text-xl font-bold mb-3">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
 
export default HowItWorksSteps;