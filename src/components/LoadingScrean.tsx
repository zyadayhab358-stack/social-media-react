
export default function LoadingScreen() {
  return (
    <div className="min-h-screen bg-[#09090f] flex items-center justify-center overflow-hidden relative">

      {/* Background Effects */}
      <div className="absolute w-80 h-80 bg-violet-600/10 blur-[120px] rounded-full" />

      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-600/10 blur-[100px] rounded-full" />

      {/* Loading Content */}
      <div className="relative z-10 flex flex-col items-center">

        {/* Logo */}
        <div className="relative w-20 h-20 flex items-center justify-center mb-8">

          {/* Outer Ring */}
          <div className="absolute inset-0 rounded-2xl border-2 border-violet-500/20 animate-pulse" />

          {/* Logo Background */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-violet-500/20">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-9 h-9"
            >
              <circle
                cx="12"
                cy="12"
                r="8"
                stroke="white"
                strokeWidth="2.5"
              />

              <circle
                cx="12"
                cy="12"
                r="3"
                fill="white"
              />
            </svg>

          </div>

          {/* Loading Spinner */}
          <div className="absolute -inset-2 rounded-3xl border-2 border-transparent border-t-violet-400 animate-spin" />

        </div>

        {/* Brand Name */}
        <h1 className="text-3xl font-bold text-white tracking-tight">
          circle<span className="text-violet-400">.</span>
        </h1>

        <p className="text-zinc-500 text-sm mt-3">
          Connecting people, building communities.
        </p>

        {/* Loading Bar */}
        <div className="w-48 h-1 bg-white/10 rounded-full mt-10 overflow-hidden">

          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 animate-loading" />

        </div>

        {/* Loading Text */}
        <p className="text-zinc-600 text-xs mt-4 tracking-widest uppercase">
          Preparing your experience...
        </p>

      </div>

    </div>
  );
}
