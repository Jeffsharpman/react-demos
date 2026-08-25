import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";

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
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-xl px-4 py-12 text-foreground shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      {/* Heading */}
      <div className="relative z-10 mx-auto max-w-xl text-center">
        <span className="mb-3 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
          Interactive Stack
        </span>
        <h2 className="text-3xl font-black uppercase tracking-tighter italic sm:text-4xl text-foreground">
          Card <span className="text-primary italic">Slider</span>
        </h2>
      </div>

      {/* Stacked Fan Card Container */}
      <div className="relative mx-auto mt-14 h-110 w-full max-w-85">
        {STACK_DATA.map((card, index) => {
          const total = STACK_DATA.length;
          const offset = (index - activeIndex + total) % total;

          let transformStyles = "";
          if (offset === 0) {
            transformStyles =
              "z-30 rotate-0 scale-100 opacity-100 shadow-2xl cursor-pointer hover:-translate-y-2 hover:scale-[1.02] border-primary/40 bg-card";
          } else if (offset === 1) {
            transformStyles =
              "z-20 rotate-[-4deg] scale-[0.96] -translate-x-2 -translate-y-1 opacity-85 shadow-xl border-border bg-card/90 hover:opacity-95";
          } else if (offset === 2) {
            transformStyles =
              "z-10 rotate-[-8deg] scale-[0.92] -translate-x-4 -translate-y-2 opacity-65 shadow-lg border-border bg-card/80";
          } else {
            transformStyles =
              "z-0 rotate-[-12deg] scale-[0.88] -translate-x-6 -translate-y-3 opacity-45 shadow-md border-border bg-card/70";
          }

          return (
            <article
              key={card.id}
              onClick={() =>
                offset === 0 ? cycleNext() : setCardActive(index)
              }
              aria-label={`Select ${card.title} card`}
              className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border p-7 text-foreground transition-all duration-500 ease-out ${transformStyles}`}
            >
              {/* Internal Accent Glow */}
              <div
                className={`pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-linear-to-br ${card.accentGlow} blur-2xl`}
              />

              {/* Card Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span
                  className={`rounded-xl border px-3 py-1 font-mono text-xs font-black ${card.badgeColor}`}
                >
                  {card.id}
                </span>
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground opacity-80">
                  {card.category}
                </span>
              </div>

              {/* Card Content */}
              <div className="relative z-10 my-auto pt-4">
                <h3 className="text-3xl font-black uppercase tracking-tight text-foreground italic">
                  {card.title}
                </h3>
                <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted-foreground leading-relaxed opacity-90">
                  {card.description}
                </p>
              </div>

              {/* Card Footer Arrow Indicator */}
              <div className="relative z-10 flex items-center justify-between border-t border-border pt-4">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-70">
                  {offset === 0 ? "Click to next" : "Click to inspect"}
                </span>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300 ${
                    offset === 0
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30 hover:scale-110"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Progress Dots & Instruction */}
      <div className="relative z-10 mt-10 flex flex-col items-center gap-3">
        <div className="flex items-center gap-2">
          {STACK_DATA.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCardActive(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === activeIndex
                  ? "w-8 bg-primary shadow-[0_0_10px_var(--color-primary)]"
                  : "w-2 bg-border hover:bg-muted-foreground/40"
              }`}
            />
          ))}
        </div>
        <p className="text-[10px] font-black tracking-[0.25em] text-muted-foreground uppercase opacity-75">
          Click active card or dots to cycle
        </p>
      </div>
    </section>
  );
};

export default FanCard;
