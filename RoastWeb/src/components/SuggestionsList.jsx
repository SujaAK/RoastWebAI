import React from 'react';
 
const SuggestionsList = ({ suggestions }) => (
  <div
    className="p-6 sm:p-8 rounded-2xl max-w-4xl mx-auto"
    style={{
      background: "rgba(251,191,36,0.05)",
      border: "1px solid rgba(251,191,36,0.15)",
      fontFamily: "'Syne', sans-serif",
    }}
  >
    <p className="text-xs font-bold tracking-widest uppercase mb-6 text-yellow-500">
      💡 Top Suggestions
    </p>
    <ul className="space-y-4">
      {suggestions.map((s, index) => (
        <li key={index} className="flex items-start gap-4">
          <span
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-black"
            style={{ background: "linear-gradient(135deg, #fbbf24, #f59e0b)" }}
          >
            {index + 1}
          </span>
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{s}</p>
        </li>
      ))}
    </ul>
  </div>
);
 
export default SuggestionsList;