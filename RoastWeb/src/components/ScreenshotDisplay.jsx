import React from 'react';

const ScreenshotDisplay = ({ url }) => {
  const safeUrl = url.startsWith('http') ? url : `https://${url}`;

  return (
    <div className="my-10 text-center px-4 sm:px-0">
      <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800 mb-6 select-none">
        Site Preview
      </h2>
      <div
        className="inline-block rounded-2xl overflow-hidden border-4 border-transparent 
                   bg-gradient-to-tr from-indigo-400 via-purple-500 to-pink-500 p-1 shadow-lg"
      >
        <img
          src={`https://image.thum.io/get/width/900/crop/600/noanimate/${safeUrl}`}
          alt="Website screenshot"
          className="w-full max-w-[800px] h-auto rounded-xl block"
          loading="lazy"
          style={{ userSelect: 'none' }}
        />
      </div>
    </div>
  );
};

export default ScreenshotDisplay;
