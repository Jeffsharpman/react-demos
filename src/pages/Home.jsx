import React, { useState } from "react";
import MainLayout from "../layout/MainLayout";
import DashboardCard from "../components/DashboardCard";
import Form from "../components/Form";
import Counter from "../components/Counter";
import ShoppingList from "../components/ShoppingList";
import StopWatch from "../components/StopWatch";
import Todo from "../components/Todo";
import CoffeeCard from "../components/CoffeeCard";
import FanCard from "../components/FanCard";
import StatusSharePrompt from "../components/StatusSharePrompt";
import TestimonialCarousel from "../components/TestimonialCarousel";
import MarkdownEditor from "../components/MarkdownEditor";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

// Define your dashboard views as a list of objects with titles, badges, and components
const dashboardItems = [
  {
    id: "markdown-editor",
    title: "Markdown & HTML Previewer",
    badge: "Editor",
    component: <MarkdownEditor />,
  },
  {
    id: "form",
    title: "User Registration",
    badge: "Input",
    component: <Form />,
  },
  {
    id: "counter",
    title: "Live Counter",
    badge: "State",
    component: <Counter />,
  },
  { id: "todo", title: "Task Management", badge: "Todo", component: <Todo /> },
  {
    id: "shopping",
    title: "Shopping List",
    badge: "Utility",
    component: <ShoppingList />,
  },
  {
    id: "stopwatch",
    title: "Precision Stopwatch",
    badge: "Timer",
    component: <StopWatch />,
  },
  {
    id: "coffee",
    title: "Coffee Experience",
    badge: "Featured",
    component: <CoffeeCard />,
  },
  {
    id: "fan",
    title: "Smart Fan Control",
    badge: "Device",
    component: <FanCard />,
  },
  {
    id: "status",
    title: "Status Broadcast",
    badge: "Prompt",
    component: <StatusSharePrompt />,
  },
  {
    id: "testimonials",
    title: "Client Testimonials",
    badge: "Carousel",
    component: <TestimonialCarousel />,
  },
];

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentItem = dashboardItems[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? dashboardItems.length - 1 : prev - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === dashboardItems.length - 1 ? 0 : prev + 1,
    );
  };

  return (
    <MainLayout>
      {/* Active Centered Component Container */}
      <div className="w-full transition-all duration-300">
        <DashboardCard title={currentItem.title} badge={currentItem.badge}>
          {currentItem.component}
        </DashboardCard>
      </div>

      {/* Navigation Controls */}
      <div className="mt-8 flex items-center justify-between w-full px-2">
        <button
          type="button"
          onClick={handlePrev}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-border bg-card/60 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:border-primary/50 hover:bg-muted hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all duration-300 cursor-pointer active:scale-95"
        >
          <ChevronLeft className="w-4 h-4 text-primary" />
          Previous
        </button>

        <div className="flex items-center gap-1.5 rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-4 py-2.5 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground font-mono">
            {currentIndex + 1 < 10 ? `0${currentIndex + 1}` : currentIndex + 1}{" "}
            /{" "}
            {dashboardItems.length < 10
              ? `0${dashboardItems.length}`
              : dashboardItems.length}
          </span>
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl border border-border bg-card/60 backdrop-blur-xl text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:border-primary/50 hover:bg-muted hover:shadow-[0_0_20px_-5px_var(--color-primary)] transition-all duration-300 cursor-pointer active:scale-95"
        >
          Next
          <ChevronRight className="w-4 h-4 text-primary" />
        </button>
      </div>
    </MainLayout>
  );
};

export default Home;
