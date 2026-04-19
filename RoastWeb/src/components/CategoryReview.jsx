import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
 
const categoryMeta = {
  UIUX: { label: 'UI / UX Design', emoji: '🎨', accent: '#818cf8' },
  SEO: { label: 'SEO', emoji: '🔍', accent: '#34d399' },
  CLARITY: { label: 'Clarity', emoji: '💡', accent: '#fbbf24' },
  PERFORMANCE: { label: 'Performance', emoji: '⚡', accent: '#f97316' },
  MOBILE: { label: 'Mobile', emoji: '📱', accent: '#38bdf8' },
};
 
const getScoreColor = (score) => {
  if (score >= 4) return '#22c55e';
  if (score >= 3) return '#f59e0b';
  if (score >= 2) return '#f97316';
  return '#ef4444';
};
 
const CategoryReview = ({ type, data }) => {
  const safeScore =
    typeof data.score === 'number' && data.score >= 0 && data.score <= 5
      ? data.score
      : 0;
 
  const meta = categoryMeta[type] || { label: type, emoji: '📋', accent: '#a78bfa' };
  const scoreColor = getScoreColor(safeScore);
 
  return (
    <div
      className="rounded-2xl p-6 sm:p-8 max-w-4xl mx-auto w-full relative overflow-hidden transition-all duration-300"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        fontFamily: "'Syne', sans-serif",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.border = `1px solid ${meta.accent}44`;
        e.currentTarget.style.background = "rgba(255,255,255,0.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.border = "1px solid rgba(255,255,255,0.07)";
        e.currentTarget.style.background = "rgba(255,255,255,0.03)";
      }}
    >
      {/* Accent glow top-left */}
      <div
        className="absolute top-0 left-0 w-32 h-32 rounded-full opacity-10 blur-2xl pointer-events-none"
        style={{ background: meta.accent }}
      />
 
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{meta.emoji}</span>
          <h3 className="text-white text-xl sm:text-2xl font-bold tracking-wide">
            {meta.label}
          </h3>
        </div>
        <div className="w-16 h-16 flex-shrink-0">
          <CircularProgressbar
            value={safeScore * 20}
            text={`${safeScore}/5`}
            styles={buildStyles({
              pathColor: scoreColor,
              textColor: '#ffffff',
              trailColor: 'rgba(255,255,255,0.08)',
              textSize: '22px',
              pathTransitionDuration: 0.8,
            })}
          />
        </div>
      </div>
 
      {/* Critique */}
      <div className="mb-5">
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#ef4444' }}>
          🔥 Critique
        </p>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          {data.feedback}
        </p>
      </div>
 
      {/* Divider */}
      <div className="h-px my-5" style={{ background: "rgba(255,255,255,0.06)" }} />
 
      {/* Improvement */}
      <div>
        <p className="text-xs font-bold tracking-widest uppercase mb-2" style={{ color: '#22c55e' }}>
          ✅ Improvements
        </p>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          {data.improvement}
        </p>
      </div>
    </div>
  );
};
 
export default CategoryReview;