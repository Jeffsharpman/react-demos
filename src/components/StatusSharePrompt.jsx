import React from "react";

const StatusSharePrompt = () => {
  return (
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#121011] px-4 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-600/15 blur-3xl" />
      <div className="relative flex min-h-screen w-full flex-col justify-between  p-4 text-white selection:bg-white/20">
        {/* Top Header Navigation */}
        <header className="flex items-center px-2 pt-2">
          <button
            type="button"
            aria-label="Go back"
            className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
          </button>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col items-center justify-center -mt-6">
          {/* Fan Card Stack Container */}
          <div className="relative flex h-64 w-full max-w-xs items-center justify-center">
            {/* Left Card (Daniel's Story) */}
            <div
              className="absolute left-3 top-2 z-10 flex h-52 w-32 -rotate-[10deg] translate-x-2 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-cover bg-center p-3 shadow-2xl transition-transform duration-300 hover:-rotate-[12deg]"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.85)), url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80')`,
              }}
            >
              {/* User Avatar Badge */}
              <div className="h-8 w-8 overflow-hidden rounded-full border-2 border-amber-500 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80"
                  alt="Daniel profile"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Bottom Meta */}
              <div className="flex items-center justify-between text-xs font-semibold text-white/90">
                <span className="truncate tracking-wide">Daniel</span>
                <span className="text-sm">🎧</span>
              </div>
            </div>

            {/* Right Card (Friend Photo Story) */}
            <div
              className="absolute right-3 top-2 z-10 flex h-52 w-32 rotate-[10deg] -translate-x-2 flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-cover bg-center p-3 shadow-2xl transition-transform duration-300 hover:rotate-[12deg]"
              style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80')`,
              }}
            >
              {/* User Avatar Badge */}
              <div className="h-8 w-8 overflow-hidden rounded-full border-2 border-orange-400 shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80"
                  alt="Friend profile"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Center Card (Primary Action Card) */}
            <article className="relative z-20 flex h-56 w-36 cursor-pointer flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#1d272f] p-4 text-center shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition-all duration-300 hover:scale-105 active:scale-95">
              {/* Profile Picture with Plus Badge */}
              <div className="relative mb-3">
                <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-amber-400 bg-slate-900 p-0.5 shadow-lg">
                  <img
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80"
                    alt="Your profile"
                    className="h-full w-full rounded-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-white text-slate-900 shadow-md">
                  <span className="text-xs font-bold leading-none">+</span>
                </div>
              </div>

              {/* Title */}
              <span className="font-serif text-base font-semibold italic tracking-wide text-white/95">
                Add status
              </span>
            </article>
          </div>

          {/* Cursive Subtitle */}
          <p className="mt-10 max-w-xs text-center font-serif text-lg font-medium italic leading-snug text-white/90">
            Share your own moments with people you choose
          </p>

          {/* CTA Button */}
          <button
            type="button"
            className="mt-6 rounded-full bg-white px-7 py-2.5 font-serif text-sm font-semibold italic text-slate-900 shadow-xl transition-all duration-200 hover:bg-white/90 active:scale-95"
          >
            Add status
          </button>
        </main>

        {/* Bottom Mobile Home Indicator Bar */}
        <footer className="flex justify-center pb-1">
          <div className="h-1 w-32 rounded-full bg-white/20" />
        </footer>
      </div>
    </section>
  );
};

export default StatusSharePrompt;
