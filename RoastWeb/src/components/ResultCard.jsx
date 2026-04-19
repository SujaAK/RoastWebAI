import React from 'react';

const ResultCard = ({ title, roast, suggestion, score }) => {
  return (
    <div className="bg-amber-100 p-6 rounded-lg shadow-md mb-6 transform transition-transform hover:scale-105 w-full max-w-3xl mx-auto">
      <h2 className="font-bold text-blue-950 text-4xl">{title}</h2>
      {roast && <p className="text-2xl font-semibold text-cyan-950 mt-2">Roast: {roast}</p>}
      {suggestion && <p className="text-2xl font-semibold text-cyan-950 mt-2">Suggestion: {suggestion}</p>}
      {score !== undefined && <p className="text-2xl font-semibold text-cyan-950 mt-2">Score: {score}</p>}
    </div>
  );
};

export default ResultCard;
