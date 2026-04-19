import React from 'react';
 
const WebsiteHeader = ({ website }) => (
  <div className="text-center py-8 max-w-4xl mx-auto px-4" style={{ fontFamily: "'Syne', sans-serif" }}>
    <p className="text-gray-500 text-sm font-bold tracking-widest uppercase mb-3">Roasting</p>
    <h2
      className="text-3xl sm:text-4xl md:text-5xl font-black break-all leading-tight"
      style={{
        background: "linear-gradient(135deg, #ffffff 0%, #ff6b35 60%, #ff0000 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {website}
    </h2>
  </div>
);
 
export default WebsiteHeader;
 