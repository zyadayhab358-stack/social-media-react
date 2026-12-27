import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="dark h-screen overflow-hidden bg-[#09090f] text-white grid grid-cols-1 lg:grid-cols-2">

      {/* Left Side */}
      <section className="relative hidden lg:flex h-screen flex-col justify-between overflow-hidden bg-gradient-to-br from-[#17102e] via-[#100d20] to-[#09090f] p-7 xl:p-10">

        {/* Background Effects */}
        <div className="absolute -top-32 -left-32 w-72 h-72 bg-violet-600/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/15 blur-[100px] rounded-full pointer-events-none" />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">

          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
              <circle cx="12" cy="12" r="8" stroke="white" strokeWidth="2.5" />
              <circle cx="12" cy="12" r="3" fill="white" />
            </svg>
          </div>

          <span className="text-xl font-bold tracking-tight">
            Circle<span className="text-violet-400">.</span>
          </span>

        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-md my-auto py-5">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-400/20 bg-violet-500/10 text-violet-300 text-[10px] font-semibold mb-6">

            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />

            YOUR PEOPLE. YOUR COMMUNITY.

          </div>

          {/* Heading */}
          <h1 className="text-4xl xl:text-5xl font-bold leading-tight tracking-tight">

            Connect with people,

            <span className="block mt-1 bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              share your world.
            </span>

          </h1>

          {/* Description */}
          <p className="mt-5 text-zinc-400 leading-7 text-sm max-w-sm">

            Discover communities, share your thoughts, and connect with people who make every moment meaningful.

          </p>

          {/* Social Post Card */}
          <div className="mt-7 max-w-sm rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-4">

            {/* Post Header */}
            <div className="flex items-center justify-between mb-4">

              <div className="flex items-center gap-2.5">

                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-sm font-bold">
                  S
                </div>

                <div>
                  <h3 className="text-xs font-semibold">
                    Sarah Mitchell
                  </h3>

                  <p className="text-[10px] text-zinc-500 mt-1">
                    2 hours ago
                  </p>
                </div>

              </div>

              <span className="text-zinc-500 text-lg">
                ···
              </span>

            </div>

            {/* Post Content */}
            <p className="text-xs text-zinc-300 leading-5">
              Sometimes the best connections start with a simple hello. ✨
            </p>

            {/* Post Image */}
            <div className="mt-3 h-20 rounded-lg bg-gradient-to-br from-violet-500/20 via-indigo-500/20 to-purple-500/10 flex items-center justify-center border border-white/5">

              <div className="text-center">
                <div className="text-xl mb-1">✦</div>

                <p className="text-[10px] text-violet-200 font-medium">
                  Share your moments
                </p>
              </div>

            </div>

            {/* Post Actions */}
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">

              <div className="flex items-center gap-4 text-[10px] text-zinc-400">

                <span>
                  <span className="text-pink-400 mr-1">♥</span>
                  248 Likes
                </span>

                <span>
                  💬 32 Comments
                </span>

              </div>

              <span className="text-violet-400 text-sm">
                ↗
              </span>

            </div>

          </div>

          {/* Community Stats */}
          <div className="flex items-center gap-7 mt-6">

            <div>
              <h3 className="text-xl font-bold">
                10K<span className="text-violet-400">+</span>
              </h3>

              <p className="text-[10px] text-zinc-500 mt-1">
                Active Members
              </p>
            </div>

            <div className="w-px h-8 bg-white/10" />

            <div>
              <h3 className="text-xl font-bold">
                500<span className="text-violet-400">+</span>
              </h3>

              <p className="text-[10px] text-zinc-500 mt-1">
                Communities
              </p>
            </div>

            <div className="w-px h-8 bg-white/10" />

            <div>
              <h3 className="text-xl font-bold">
                24/7
              </h3>

              <p className="text-[10px] text-zinc-500 mt-1">
                Connections
              </p>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="relative z-10 flex justify-between items-center text-[10px] text-zinc-600">

          <span>© 2026 Circle Inc.</span>

          <span>Made for meaningful connections.</span>

        </div>

      </section>

      {/* Right Side */}
      <section className="relative h-screen overflow-y-auto bg-[#09090f] flex items-center justify-center p-5 md:p-8">

        {/* Background Effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-600/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 w-full max-w-sm">

          {/* Mobile Logo */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-8">

            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold">
              C
            </div>

            <span className="text-xl font-bold">
              circle<span className="text-violet-400">.</span>
            </span>

          </div>

          {/* Authentication Form */}
          <Outlet />
         

        </div>

      </section>

    </div>
  );
}