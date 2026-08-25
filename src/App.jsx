import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { PopoverProvider } from "./libs/PopoverContext";

// Import Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

// Optional: If you want dedicated standalone page views instead of just carousel items,
// you can wrap them in MainLayout or let MainLayout handle them individually.

const App = () => {
  return (
    <BrowserRouter>
      <PopoverProvider>
        <Routes>
          {/* Home Route containing the carousel & components */}
          <Route path="/" element={<Home />} />
          {/* Dedicated individual routes if accessed directly */}
          <Route path="/about" element={<About />} />{" "}
          {/* Or dedicated page wrappers */}
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </PopoverProvider>
    </BrowserRouter>
  );
};

export default App;
