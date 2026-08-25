import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Star, ArrowRight } from "lucide-react";

const COFFEE_ITEMS = [
  {
    id: 1,
    name: "Mambilla Highland Roast",
    category: "Single Origin Espresso",
    price: "₦7,500",
    rating: "4.9",
    notes: "Honey • Wild Jasmine • Caramel",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    name: "Jos Plateau Cold Brew",
    category: "Signature Craft",
    price: "₦6,800",
    rating: "4.8",
    notes: "Dark Chocolate • Citrus • Vanilla",
    image:
      "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    name: "Lagos Velvet Latte",
    category: "Artisan Specialty",
    price: "₦8,200",
    rating: "5.0",
    notes: "Spiced Cinnamon • Oat Milk • Cocoa",
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1200&q=80",
  },
];

const CoffeeCard = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % COFFEE_ITEMS.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + COFFEE_ITEMS.length) % COFFEE_ITEMS.length,
    );
  };

  return (
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-border bg-card/90 backdrop-blur-xl px-6 py-12 text-foreground shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      {/* Header */}
      <div className="relative z-10 mb-10 text-center">
        <span className="mb-3 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
          Curated Roasts
        </span>
        <h2 className="text-3xl font-black uppercase tracking-tighter italic sm:text-4xl text-foreground">
          What we're currently loving.
          <span className="block text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mt-2 opacity-80">
            The Best Coffee in Nigeria
          </span>
        </h2>
      </div>

      {/* Stacked Cards Container */}
      <div className="relative mx-auto min-h-115 w-full max-w-md sm:min-h-127.5">
        {COFFEE_ITEMS.map((item, index) => {
          const total = COFFEE_ITEMS.length;
          const offset = (index - activeIndex + total) % total;

          let stackClasses = "";
          if (offset === 0) {
            stackClasses =
              "z-30 scale-100 rotate-0 translate-y-0 opacity-100 shadow-2xl pointer-events-auto border-primary/30";
          } else if (offset === 1) {
            stackClasses =
              "z-20 scale-[0.93] rotate-[4deg] translate-y-4 opacity-70 shadow-xl pointer-events-none border-border";
          } else {
            stackClasses =
              "z-10 scale-[0.86] rotate-[-4deg] translate-y-8 opacity-40 shadow-lg pointer-events-none border-border";
          }

          return (
            <article
              key={item.id}
              className={`absolute inset-x-0 top-0 overflow-hidden rounded-3xl border bg-card p-4 transition-all duration-500 ease-out sm:p-5 ${stackClasses}`}
            >
              {/* Image Container */}
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Rating Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 backdrop-blur-md border border-border">
                  <Star className="w-3.5 h-3.5 fill-primary text-primary" />
                  <span className="text-[10px] font-black tracking-widest text-foreground">
                    {item.rating}
                  </span>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 rounded-xl bg-primary px-3.5 py-1.5 text-[10px] font-black uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/20">
                  {item.price}
                </div>

                {/* Stack Navigation Arrows */}
                {offset === 0 && (
                  <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous item"
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-background/80 text-foreground border border-border backdrop-blur-md transition hover:bg-background hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next item"
                      className="flex h-11 w-11 items-center justify-center rounded-2xl bg-background/80 text-foreground border border-border backdrop-blur-md transition hover:bg-background hover:scale-110 active:scale-95 cursor-pointer shadow-lg"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>

              {/* Card Meta details */}
              <div className="mt-4 px-1 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-60">
                    {index + 1} / {COFFEE_ITEMS.length}
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-black uppercase tracking-tight text-foreground italic">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-muted-foreground uppercase tracking-wider opacity-80">
                  {item.notes}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Floating CTA Button */}
      <div className="relative z-40 mt-8 flex justify-center">
        <button
          type="button"
          className="group flex items-center gap-3 rounded-2xl border border-primary/40 bg-primary py-3 pl-6 pr-3 text-[10px] font-black uppercase tracking-[0.2em] text-primary-foreground shadow-xl shadow-primary/20 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>Start your Order</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-background text-foreground transition-transform duration-300 group-hover:translate-x-1">
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </div>
    </section>
  );
};

export default CoffeeCard;
