import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900">
      <div className="animate-pulse flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
          <span className="text-3xl font-bold text-white">💳</span>
        </div>
        <p className="mt-4 text-gray-300 font-semibold animate-bounce">
          Banking App Loading...
        </p>
      </div>
    </div>
  );
};

export default Loader;
