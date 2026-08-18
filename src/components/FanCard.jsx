import React, { useState } from "react";

const STACK_DATA = [
  {
    id: "01",
    title: "React",
    category: "Frontend Library",
    description:
      "Build interactive user interfaces with reusable components and declarative state.",
    badgeColor: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    accentGlow: "from-cyan-500/20 via-blue-500/10 to-transparent",
  },
  {
    id: "02",
    title: "JavaScript",
    category: "Web Core",
    description:
      "Create dynamic, event-driven experiences for modern browser applications.",
    badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    accentGlow: "from-amber-500/20 via-yellow-500/10 to-transparent",
  },
  {
    id: "03",
    title: "Tailwind CSS",
    category: "Utility Styling",
    description:
      "Style modern web interfaces rapidly using composable utility-first classes.",
    badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/20",
    accentGlow: "from-sky-500/20 via-teal-500/10 to-transparent",
  },
  {
    id: "04",
    title: "Docker",
    category: "DevOps Workflow",
    description:
      "Containerize application microservices and environments effortlessly.",
    badgeColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    accentGlow: "from-blue-500/20 via-indigo-500/10 to-transparent",
  },
];

const FanCard = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const cycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % STACK_DATA.length);
  };

  const setCardActive = (index) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#121011] px-4 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-600/15 blur-3xl" />

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="mb-3 inline-block rounded-full border border-white/10 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-widest text-gray-400 uppercase">
          Interactive Stack
        </span>
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
          Card{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-400 bg-clip-text text-transparent">
            Slider
          </span>
        </h1>
      </div>

      {/* Stacked Fan Card Container */}
      <div className="relative mx-auto mt-16 h-[430px] w-full max-w-[340px]">
        {STACK_DATA.map((card, index) => {
          // Calculate relative position in ring (0 = front, 1, 2, 3 = stack depth)
          const total = STACK_DATA.length;
          const offset = (index - activeIndex + total) % total;

          // Define fan transformation parameters based on card stack depth
          let transformStyles = "";
          if (offset === 0) {
            // Active Front Card
            transformStyles =
              "z-30 rotate-0 scale-100 opacity-100 shadow-[0_25px_50px_rgba(0,0,0,0.6)] cursor-pointer hover:-translate-y-2 hover:scale-[1.02] border-cyan-500/30";
          } else if (offset === 1) {
            // Second Card
            transformStyles =
              "z-20 rotate-[-4deg] scale-[0.96] -translate-x-2 -translate-y-1 opacity-85 shadow-[0_20px_40px_rgba(0,0,0,0.45)] border-white/10 hover:opacity-95";
          } else if (offset === 2) {
            // Third Card
            transformStyles =
              "z-10 rotate-[-8deg] scale-[0.92] -translate-x-4 -translate-y-2 opacity-65 shadow-[0_15px_35px_rgba(0,0,0,0.35)] border-white/10";
          } else {
            // Back Card
            transformStyles =
              "z-0 rotate-[-12deg] scale-[0.88] -translate-x-6 -translate-y-3 opacity-45 shadow-[0_10px_25px_rgba(0,0,0,0.25)] border-white/10";
          }

          return (
            <article
              key={card.id}
              onClick={() =>
                offset === 0 ? cycleNext() : setCardActive(index)
              }
              aria-label={`Select ${card.title} card`}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[24px] border bg-[#151921] p-7 text-white transition-all duration-500 ease-out ${transformStyles}`}
            >
              {/* Internal Accent Glow */}
              <div
                className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br ${card.accentGlow} blur-2xl`}
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className={`rounded-lg border px-3 py-1 font-mono text-xs font-bold ${card.badgeColor}`}
                >
                  {card.id}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {card.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="relative z-10 my-auto pt-6">
                <h3 className="text-3xl font-extrabold tracking-tight text-white">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-gray-300">
                  {card.description}
                </p>
              </div>

              {/* Card Footer Arrow Indicator */}
              <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="text-xs font-medium text-gray-400">
                  {offset === 0 ? "Click to next" : "Click to inspect"}
                </span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-300 ${
                    offset === 0
                      ? "bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30 hover:scale-110"
                      : "bg-white/5 text-gray-400"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className="h-5 w-5"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-8.25a.75.75 0 00-.75-.75h-8.25a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress Dots & Instruction */}
      <div className="relative z-10 mt-12 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {STACK_DATA.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCardActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-cyan-400"
                  : "w-2.5 bg-white/20 hover:bg-white/40"
              }`}
            />
          ))}
        </div>
        <p className="text-xs font-semibold tracking-[0.2em] text-gray-400 uppercase">
          Click active card or dots to cycle
        </p>
      </div>
    </section>
  );
};

export default FanCard;
