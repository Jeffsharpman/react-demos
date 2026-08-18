import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Daniel Kovacs",
    role: "Senior Frontend Engineer",
    company: "Vercel",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    rating: 5,
    quote:
      "The component architecture is remarkably clean. The attention to dark-mode typography and smooth layout transitions made our dashboard launch an absolute breeze.",
    highlight: "Ultra-clean architecture & speed",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "Lead Product Designer",
    company: "Figma",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80",
    rating: 5,
    quote:
      "Finding UI components with this level of visual polish is rare. The card depth and elevation math give our SaaS product an elite, luxury feel.",
    highlight: "Elite visual polish and depth",
  },
  {
    id: 3,
    name: "Amara Okonkwo",
    role: "Product Lead",
    company: "Paystack",
    avatar:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=300&q=80",
    bgImage:
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80",
    rating: 5,
    quote:
      "Our customer conversion jumped by 28% after switching to these interactive story card flows. Highly recommended for modern tech brands.",
    highlight: "+28% conversion rate boost",
  },
];

const TestimonialCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const total = TESTIMONIALS.length;

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between bg-[#0b1014] p-4 text-white selection:bg-cyan-500/30">
      {/* Top Header */}
      <header className="mx-auto flex w-full max-w-md items-center justify-between px-2 pt-4">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs font-medium tracking-widest text-cyan-400 uppercase">
          Client Feedback
        </span>
        <span className="font-mono text-xs text-white/50">
          0{activeIndex + 1} / 0{total}
        </span>
      </header>

      {/* Main Interactive Carousel Area */}
      <main className="my-auto flex flex-col items-center justify-center py-6">
        {/* Animated Fanned Card Stack Container */}
        <div className="relative flex h-64 w-full max-w-xs items-center justify-center sm:h-72">
          {TESTIMONIALS.map((item, index) => {
            // Compute relative offset index position (-1, 0, 1)
            let offset = (index - activeIndex) % total;
            if (offset < 0) offset += total;
            if (offset === total - 1) offset = -1;

            // Define target spring properties per offset position
            let x = 0;
            let rotate = 0;
            let scale = 0.8;
            let zIndex = 0;
            let opacity = 0;
            let isCenter = false;

            if (offset === 0) {
              // Center Active Card
              x = 0;
              rotate = 0;
              scale = 1;
              zIndex = 20;
              opacity = 1;
              isCenter = true;
            } else if (offset === 1) {
              // Right Card
              x = 75;
              rotate = 12;
              scale = 0.88;
              zIndex = 10;
              opacity = 0.85;
            } else if (offset === -1) {
              // Left Card
              x = -75;
              rotate = -12;
              scale = 0.88;
              zIndex = 10;
              opacity = 0.85;
            }

            return (
              <motion.article
                key={item.id}
                onClick={() => {
                  if (offset === 1) handleNext();
                  if (offset === -1) handlePrev();
                }}
                initial={false}
                animate={{
                  x,
                  rotate,
                  scale,
                  zIndex,
                  opacity,
                }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 25,
                  mass: 0.8,
                }}
                className={`absolute top-2 flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border transition-colors ${
                  isCenter
                    ? "h-60 w-40 border-white/20 bg-[#172026] p-4 shadow-[0_20px_45px_rgba(0,0,0,0.7)] sm:h-64 sm:w-44"
                    : "h-52 w-32 border-white/10 bg-cover bg-center p-3 shadow-2xl sm:h-56 sm:w-36"
                }`}
                style={
                  !isCenter
                    ? {
                        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.85)), url('${item.bgImage}')`,
                      }
                    : undefined
                }
              >
                {/* Center Active Card Inner Layout */}
                {isCenter ? (
                  <>
                    <div className="relative mt-1 self-center">
                      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-cyan-400 bg-slate-900 p-0.5 shadow-lg">
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-full w-full rounded-full object-cover"
                        />
                      </div>
                      <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-400 text-slate-950 shadow-md">
                        <span className="text-xs">★</span>
                      </div>
                    </div>

                    <div className="my-auto px-1 text-center">
                      <h3 className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] font-medium text-cyan-400">
                        {item.role}
                      </p>
                      <p className="mt-2 rounded-md bg-white/5 px-2 py-1 text-[10px] italic text-white/80">
                        "{item.highlight}"
                      </p>
                    </div>

                    <div className="flex justify-center items-center gap-0.5 text-xs text-amber-400">
                      {"★".repeat(item.rating)}
                    </div>
                  </>
                ) : (
                  /* Side Preview Cards Layout */
                  <>
                    <div
                      className={`h-8 w-8 overflow-hidden rounded-full border-2 shadow-md ${
                        offset === -1 ? "border-amber-400" : "border-cyan-400"
                      }`}
                    >
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className={offset === -1 ? "text-left" : "text-right"}>
                      <p className="truncate text-xs font-bold text-white/90">
                        {item.name}
                      </p>
                      <p className="truncate text-[10px] text-white/60">
                        {item.company}
                      </p>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Smooth Quote Text Animation */}
        <div className="mx-auto mt-8 h-28 max-w-sm px-4 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <p className="font-serif text-base italic leading-relaxed text-white/90 sm:text-lg">
                "{current.quote}"
              </p>
              <span className="mt-3 block font-mono text-xs font-semibold tracking-wider text-white/50 uppercase">
                {current.company}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Controls */}
        <div className="mt-6 flex items-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white shadow-lg transition-all hover:bg-white/15 active:scale-95"
          >
            ←
          </button>

          {/* Dynamic Pagination Bar */}
          <div className="flex items-center gap-2 px-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className="relative h-2 overflow-hidden rounded-full bg-white/20 transition-all duration-300"
                style={{ width: idx === activeIndex ? "24px" : "8px" }}
              >
                {idx === activeIndex && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute inset-0 bg-cyan-400"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white shadow-lg transition-all hover:bg-white/15 active:scale-95"
          >
            →
          </button>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="flex justify-center pb-2">
        <div className="h-1 w-32 rounded-full bg-white/20" />
      </footer>
    </div>
  );
};

export default TestimonialCarousel;
