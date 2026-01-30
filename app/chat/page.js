import React from "react";

const Chat = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-yellow-50 to-green-100 px-4">
      <div className="relative bg-white/80 backdrop-blur-lg border border-green-200 rounded-2xl shadow-xl p-10 max-w-md w-full text-center">

        {/* Glow Effect */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-300 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-green-300 rounded-full blur-3xl opacity-40"></div>

        {/* Badge */}
        <span className="inline-block mb-4 px-4 py-1 text-sm font-semibold tracking-wide text-green-800 bg-green-100 rounded-full">
          🚧 Coming Soon
        </span>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Chat Feature
        </h1>

        {/* Description */}
        <p className="text-gray-600 mb-6 leading-relaxed">
          We’re working hard to bring you a smooth and powerful chat experience.
          This feature is currently under development.
        </p>

        {/* Progress Animation */}
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full w-2/3 bg-gradient-to-r from-green-400 to-yellow-400 animate-pulse rounded-full"></div>
        </div>

        {/* Footer Text */}
        <p className="mt-6 text-sm text-gray-500">
          Stay tuned — something awesome is on the way ✨
        </p>
      </div>
    </div>
  );
};

export default Chat;
