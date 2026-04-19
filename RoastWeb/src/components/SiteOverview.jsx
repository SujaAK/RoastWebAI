import React from 'react';
 
const SiteOverview = ({ description }) => (
  <div
    className="p-6 sm:p-8 rounded-2xl max-w-4xl mx-auto relative overflow-hidden"
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
  >
    <p className="text-xs font-bold tracking-widest uppercase mb-4 text-gray-500">
      📋 Site Overview
    </p>
    <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
      {description}
    </p>
  </div>
);
 
export default SiteOverview;
 