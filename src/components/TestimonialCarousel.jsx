import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Sparkles } from "lucide-react";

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
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card/90 px-4 py-12 text-foreground backdrop-blur-xl shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative flex min-h-137.5 w-full flex-col justify-between p-4 selection:bg-primary/20">
        {/* Top Header */}
        <header className="mx-auto flex w-full max-w-md items-center justify-between px-2 pt-2">
          <span className="rounded-2xl border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[10px] font-black tracking-widest text-primary uppercase shadow-[0_0_15px_-5px_var(--color-primary)]">
            Client Feedback
          </span>
          <span className="font-mono text-xs font-black tracking-widest text-muted-foreground">
            0{activeIndex + 1} / 0{total}
          </span>
        </header>

        {/* Main Interactive Carousel Area */}
        <main className="my-auto flex flex-col items-center justify-center py-6">
          {/* Animated Fanned Card Stack Container */}
          <div className="relative flex h-64 w-full max-w-xs items-center justify-center sm:h-72">
            {TESTIMONIALS.map((item, index) => {
              let offset = (index - activeIndex) % total;
              if (offset < 0) offset += total;
              if (offset === total - 1) offset = -1;

              let x = 0;
              let rotate = 0;
              let scale = 0.8;
              let zIndex = 0;
              let opacity = 0;
              let isCenter = false;

              if (offset === 0) {
                x = 0;
                rotate = 0;
                scale = 1;
                zIndex = 20;
                opacity = 1;
                isCenter = true;
              } else if (offset === 1) {
                x = 75;
                rotate = 12;
                scale = 0.88;
                zIndex = 10;
                opacity = 0.85;
              } else if (offset === -1) {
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
                  className={`absolute top-2 flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border transition-all ${
                    isCenter
                      ? "h-60 w-40 border-primary/40 bg-card/90 backdrop-blur-xl p-4 shadow-[0_20px_45px_rgba(0,0,0,0.6)] hover:border-primary/60 hover:shadow-[0_0_25px_var(--color-primary)] sm:h-64 sm:w-44"
                      : "h-52 w-32 border-border/40 bg-cover bg-center p-3.5 shadow-2xl sm:h-56 sm:w-36"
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
                        <div className="h-16 w-16 overflow-hidden rounded-2xl border border-primary/40 bg-card/60 p-0.5 shadow-lg">
                          <img
                            src={item.avatar}
                            alt={item.name}
                            className="h-full w-full rounded-xl object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md shadow-primary/30">
                          <Star className="h-3.5 w-3.5 fill-current" />
                        </div>
                      </div>

                      <div className="my-auto px-1 text-center">
                        <h3 className="text-xs font-black uppercase tracking-tight text-foreground italic sm:text-sm">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-[10px] font-black uppercase tracking-widest text-primary">
                          {item.role}
                        </p>
                        <p className="mt-2 rounded-xl border border-border bg-card/60 px-2 py-1 text-[9px] font-black uppercase tracking-wider text-muted-foreground italic">
                          "{item.highlight}"
                        </p>
                      </div>

                      <div className="flex justify-center items-center gap-0.5 text-xs text-amber-400">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </>
                  ) : (
                    /* Side Preview Cards Layout */
                    <>
                      <div
                        className={`h-8 w-8 overflow-hidden rounded-xl border shadow-md ${
                          offset === -1
                            ? "border-amber-400/60"
                            : "border-primary/60"
                        }`}
                      >
                        <img
                          src={item.avatar}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div
                        className={offset === -1 ? "text-left" : "text-right"}
                      >
                        <p className="truncate text-[10px] font-black uppercase tracking-widest text-foreground">
                          {item.name}
                        </p>
                        <p className="truncate text-[9px] font-black uppercase tracking-wider text-muted-foreground">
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
                <p className="text-xs font-black uppercase tracking-wider text-foreground opacity-90 leading-relaxed italic sm:text-sm">
                  "{current.quote}"
                </p>
                <span className="mt-3 block font-mono text-[10px] font-black tracking-[0.25em] text-primary uppercase">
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
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card/60 text-foreground backdrop-blur-md shadow-lg transition-all hover:bg-muted hover:border-primary/40 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Dynamic Pagination Bar */}
            <div className="flex items-center gap-2 px-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="relative h-2 overflow-hidden rounded-full bg-border transition-all duration-300 cursor-pointer"
                  style={{ width: idx === activeIndex ? "28px" : "8px" }}
                >
                  {idx === activeIndex && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-primary shadow-[0_0_10px_var(--color-primary)]"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-card/60 text-foreground backdrop-blur-md shadow-lg transition-all hover:bg-muted hover:border-primary/40 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </main>

        {/* Footer Bar */}
        <footer className="flex justify-center pt-6 pb-1">
          <div className="h-1.5 w-32 rounded-full bg-border" />
        </footer>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
