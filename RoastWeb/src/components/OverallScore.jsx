import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { GiCampfire } from 'react-icons/gi';
 
const getScoreColor = (score) => {
  if (score >= 4) return '#22c55e';   // green
  if (score >= 3) return '#f59e0b';   // amber
  if (score >= 2) return '#f97316';   // orange
  return '#ef4444';                    // red
};
 
const getScoreLabel = (score) => {
  if (score >= 4.5) return 'Exceptional 🔥';
  if (score >= 4) return 'Solid Work';
  if (score >= 3) return 'Room to Grow';
  if (score >= 2) return 'Needs Work';
  return 'Back to Basics';
};
 
const OverallScore = ({ score, comment }) => {
  const safeScore =
    typeof score === 'number' && score >= 0 && score <= 5
      ? score
      : typeof score === 'string'
      ? parseFloat(score)
      : 0;
 
  const color = getScoreColor(safeScore);
 
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-indigo-950 to-gray-900 p-8 sm:p-12 rounded-3xl shadow-2xl max-w-4xl mx-auto overflow-hidden border border-indigo-800/40">
      {/* Background glow */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${color} 0%, transparent 70%)`,
        }}
      />
 
      <div className="relative z-10 flex flex-col sm:flex-row items-center gap-10">
        {/* Score ring */}
        <div className="flex-shrink-0 w-36 h-36 sm:w-44 sm:h-44">
          <CircularProgressbar
            value={safeScore * 20}
            text={`${safeScore}/5`}
            styles={buildStyles({
              pathColor: color,
              textColor: '#ffffff',
              trailColor: 'rgba(255,255,255,0.08)',
              textSize: '18px',
              pathTransitionDuration: 1.2,
            })}
          />
        </div>
 
        {/* Text content */}
        <div className="text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <GiCampfire className="text-orange-400 text-2xl" />
            <h3 className="text-white text-xl font-semibold tracking-wide uppercase opacity-70">
              Overall Verdict
            </h3>
          </div>
 
          <p
            className="text-4xl sm:text-5xl font-extrabold mb-3"
            style={{ color }}
          >
            {getScoreLabel(safeScore)}
          </p>
 
          {comment && (
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed italic max-w-xl">
              "{comment}"
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
 
export default OverallScore;