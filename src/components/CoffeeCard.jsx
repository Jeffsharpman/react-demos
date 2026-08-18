import React, { useState } from "react";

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
    setActiveIndex((prev) => (prev - 1 + COFFEE_ITEMS.length) % COFFEE_ITEMS.length);
  };

  return (
    <section className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-3xl border border-white/10 bg-[#121011] px-4 py-12 text-white shadow-2xl sm:px-10 sm:py-16">
      {/* Background Ambient Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-600/15 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 mb-10 text-center">
        <span className="mb-2 inline-block rounded-full border border-amber-500/20 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
          Curated Roasts
        </span>
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          What we're currently loving.
          <span className="block text-xl font-normal text-amber-200/60 sm:text-2xl sm:mt-1">
            The Best Coffee in Nigeria
          </span>
        </h2>
      </div>

      {/* Stacked Cards Container */}
      <div className="relative mx-auto min-h-[440px] w-full max-w-md sm:min-h-[490px]">
        {COFFEE_ITEMS.map((item, index) => {
          // Calculate relative position in stack ring
          const total = COFFEE_ITEMS.length;
          const offset = (index - activeIndex + total) % total;

          // Define card stack styles based on depth
          let stackClasses = "";
          if (offset === 0) {
            // Front Card
            stackClasses =
              "z-30 scale-100 rotate-0 translate-y-0 opacity-100 shadow-2xl pointer-events-auto";
          } else if (offset === 1) {
            // Middle Card behind
            stackClasses =
              "z-20 scale-[0.93] rotate-[5deg] translate-y-4 opacity-75 shadow-xl pointer-events-none";
          } else {
            // Back Card behind
            stackClasses =
              "z-10 scale-[0.86] rotate-[-5deg] translate-y-8 opacity-45 shadow-lg pointer-events-none";
          }

          return (
            <article
              key={item.id}
              className={`absolute inset-x-0 top-0 overflow-hidden rounded-3xl border border-stone-200/20 bg-stone-900 p-4 transition-all duration-500 ease-out sm:p-5 ${stackClasses}`}
            >
              {/* Image Container */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-800">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 backdrop-blur-md">
                  <span className="text-xs text-amber-400">★</span>
                  <span className="text-xs font-medium text-white">{item.rating}</span>
                </div>

                {/* Price Tag */}
                <div className="absolute bottom-3 right-3 rounded-xl bg-amber-500/90 px-3.5 py-1.5 text-xs font-bold text-stone-950 backdrop-blur-md">
                  {item.price}
                </div>

                {/* Stack Navigation Arrows (visible on active card) */}
                {offset === 0 && (
                  <div className="absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous item"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-900/80 text-lg text-white backdrop-blur-md transition hover:bg-stone-900 hover:scale-110 active:scale-95"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next item"
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-900/80 text-lg text-white backdrop-blur-md transition hover:bg-stone-900 hover:scale-110 active:scale-95"
                    >
                      →
                    </button>
                  </div>
                )}
              </div>

              {/* Card Meta details */}
              <div className="mt-4 px-1 pb-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-amber-400/90">
                    {item.category}
                  </span>
                  <span className="text-xs text-stone-400">
                    {index + 1} of {COFFEE_ITEMS.length}
                  </span>
                </div>
                <h3 className="mt-1 text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-stone-400 sm:text-sm">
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
          className="group flex items-center gap-3 rounded-full border border-amber-500/30 bg-gradient-to-r from-amber-500 to-amber-600 py-2.5 pl-7 pr-2.5 text-base font-semibold text-stone-950 shadow-xl shadow-amber-500/20 transition-all duration-300 hover:scale-105 hover:shadow-amber-500/35 active:scale-95"
        >
          <span>Start your Order</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-950 text-amber-400 transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </section>
  );
};

export default CoffeeCard;