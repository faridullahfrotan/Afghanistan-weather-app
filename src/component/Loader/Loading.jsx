
const Loading = () => {
  return (
    <div dir="ltr" className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#080D19] text-white">

      {/* Animated Icon */}
      <div className="relative flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border-4 border-white/10 border-t-green-700 animate-spin" />

        <div className="absolute">
          <svg
            className="w-9 h-9 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3 15a4 4 0 014-4h1a5 5 0 019-2 4 4 0 011 8H7a4 4 0 01-4-2z"
            />
          </svg>
        </div>
      </div>

      <h2 className="mt-7 text-xl font-semibold tracking-wide">
        Afghanistan Weather
      </h2>

      <p className="mt-2 text-sm text-white/50">
        please wait! for loading App...
      </p>

      {/* Progress Animation */}
      <div className="mt-8 w-52 h-1 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-1/2 rounded-full bg-green-700 animate-loader" />
      </div>

      <p className="mt-3 text-xs text-green-600">
        Loading...
      </p>

    </div>
  );
};

export default Loading;
