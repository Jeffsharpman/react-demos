import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased selection:bg-primary/20 selection:text-primary relative flex flex-col justify-between overflow-hidden">
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Centered */}
      <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 my-auto flex flex-col items-center">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default MainLayout;
