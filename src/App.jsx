import React from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import Counter from "./components/Counter";
import ShoppingList from "./components/ShoppingList";
import StopWatch from "./components/StopWatch";
import Todo from "./components/Todo";
import { PopoverProvider } from "./libs/PopoverContext";
import CoffeeCard from "./components/CoffeeCard";
import FanCard from "./components/FanCard";
import StatusSharePrompt from "./components/StatusSharePrompt";
import TestimonialCarousel from "./components/TestimonialCarousel";

const App = () => {
  return (
    <PopoverProvider>
      <div className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary">
        {/* Navigation Bar */}
        <Navbar />

        {/* Main Dashboard Layout */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
            {/* Widget 1: Interactive Form Input */}
            <section className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md sm:p-6 lg:col-span-1">
              <div>
                <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                  <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                    User Registration
                  </h2>
                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Input
                  </span>
                </header>
                <Form />
              </div>
            </section>

            {/* Widget 2: Shopping List Manager */}
            <section className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md sm:p-6 md:col-span-2 lg:col-span-2 xl:col-span-2">
              <div>
                <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                      Shopping Inventory
                    </h2>
                  </div>
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
                    Active List
                  </span>
                </header>
                <ShoppingList />
              </div>
            </section>

            {/* Widget 3: Counter State Demo */}
            <section className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md sm:p-6 lg:col-span-1">
              <div>
                <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                  <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                    State Counter
                  </h2>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    Utility
                  </span>
                </header>
                <Counter />
              </div>
            </section>

            {/* Widget 4: Precision Stopwatch */}
            <section className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-200 hover:shadow-md sm:p-6 lg:col-span-1">
              <div>
                <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                  <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                    Stopwatch Tool
                  </h2>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    Timer
                  </span>
                </header>
                <StopWatch />
              </div>
            </section>

            {/* Widget 5: Interactive Task Manager */}
            <section className="flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-md sm:p-6 lg:col-span-1">
              <div>
                {/* Card Header */}
                <header className="mb-4 flex items-center justify-between border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className="h-4 w-4"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <h2 className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                      Task Manager
                    </h2>
                  </div>

                  <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                    Tasks
                  </span>
                </header>

                {/* Todo Component Container */}
                <div className="relative min-h-[220px]">
                  <Todo />
                </div>
              </div>
            </section>
            <CoffeeCard />
            <FanCard />
            {/* <StatusSharePrompt /> */}
            <TestimonialCarousel />
          </div>
        </main>
      </div>
    </PopoverProvider>
  );
};

export default App;
