import React, { useState } from "react";
 
const faqData = [
  { question: "What is RoastAI?", answer: "RoastAI is a web tool that analyzes any website URL and delivers a brutally honest AI-powered critique across design, SEO, performance, clarity, and mobile experience." },
  { question: "How does it work?", answer: "Paste a URL, and our AI fetches the page and analyzes it across 5 categories. You get detailed feedback plus a score for each — all in under a minute." },
  { question: "Is it free?", answer: "Yes, completely free. No signup, no credit card, no catch. Just your URL and our fire." },
  { question: "Can I roast my own site?", answer: "Absolutely. That's the whole point. If you're brave enough to hear the truth, drop it in." },
  { question: "Does it work on mobile?", answer: "Yes — RoastAI is fully responsive and works great on any device." },
  { question: "Will this affect my SEO?", answer: "Nope. We analyze publicly available data. Google doesn't know we called your CTA button ugly." },
];
 
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
 
  return (
    <section
      className="px-6 sm:px-12 lg:px-24 py-24"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-orange-500 text-xs font-bold tracking-widest uppercase mb-4">FAQ</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white">Questions?</h2>
        </div>
 
        <div className="space-y-3">
          {faqData.map((item, index) => (
            <div
              key={index}
              className="rounded-xl overflow-hidden transition-all duration-200"
              style={{
                background: openIndex === index ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                border: openIndex === index ? "1px solid rgba(255,69,0,0.2)" : "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left"
              >
                <span className="text-white font-semibold text-sm sm:text-base">{item.question}</span>
                <span
                  className="text-2xl font-black transition-transform duration-300 flex-shrink-0 ml-4"
                  style={{
                    color: "#ff4500",
                    transform: openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                  }}
                >
                  +
                </span>
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: openIndex === index ? "200px" : "0px" }}
              >
                <p className="px-6 pb-5 text-gray-400 text-sm sm:text-base leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
 
export default FAQ;