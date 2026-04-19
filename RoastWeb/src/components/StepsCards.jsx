import React from "react";

const StepsCards = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex flex-col items-center text-center bg-white/20 backdrop-blur-md border border-white/30 rounded-3xl shadow-md p-8 sm:p-10 max-w-sm mx-auto sm:max-w-none
      hover:border-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500 hover:shadow-[0_0_20px_rgb(255,100,100,0.5)] transition-all duration-300">
      <div className="flex items-center justify-center w-20 h-20 rounded-full bg-white/30 text-indigo-600 text-4xl mb-6 transition-transform duration-300 group-hover:scale-110">
        <Icon />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-3 px-2 sm:px-0">{title}</h3>
      <p className="text-gray-700 text-base leading-relaxed max-w-xs sm:max-w-md px-2 sm:px-0">
        {description}
      </p>
    </div>
  );
};

export default StepsCards;
