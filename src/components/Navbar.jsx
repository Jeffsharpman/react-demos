import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { Menu, X, Terminal, Cpu, Zap } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const links = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Skills", to: "/skills" },
    { name: "Projects", to: "/projects" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/80 text-foreground backdrop-blur-2xl transition-all duration-300">
      {/* Top Cybernetic Indicator Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-80 shadow-[0_0_12px_var(--color-primary)]" />

      {/* Navbar Container */}
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-22 lg:px-8">
        {/* Futuristic Brand Logo */}
        <Link
          to="/"
          className="group relative flex items-center gap-3 p-1 rounded-2xl transition-all duration-300"
          aria-label="Sharpman Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/10 text-primary shadow-[0_0_15px_-3px_var(--color-primary)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
            <Cpu className="h-5 w-5 animate-pulse" />
          </div>

          <div className="flex flex-col">
            <span className="text-lg font-black italic tracking-tighter sm:text-xl flex items-center gap-1">
              <span className="text-primary drop-shadow-[0_0_10px_var(--color-primary)]">
                SHARP
              </span>
              <span className="text-foreground">MAN</span>
              <span className="text-primary text-xs font-mono">.SYS</span>
            </span>
            <span className="text-[9px] font-mono tracking-[0.25em] text-muted-foreground uppercase opacity-80">
              [v2.6 ONLINE]
            </span>
          </div>

          <span className="absolute -bottom-1 left-3 h-0.5 w-6 bg-primary shadow-[0_0_8px_var(--color-primary)] transition-all duration-300 group-hover:w-full" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center">
          <ul className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/40 backdrop-blur-xl p-1.5 shadow-xl">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  className={({ isActive }) =>
                    `relative flex items-center gap-2 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 ${
                      isActive
                        ? "text-primary bg-primary/15 border border-primary/30 shadow-[0_0_20px_-5px_var(--color-primary)]"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground border border-transparent"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <Zap className="h-3 w-3 text-primary animate-bounce" />
                      )}
                      {link.name}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Action Cluster */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Desktop Cyber CTA */}
          <Link
            to="/contact"
            className="hidden relative group overflow-hidden rounded-2xl border border-primary/40 bg-primary px-6 py-3 text-[10px] font-black uppercase tracking-[0.25em] text-primary-foreground shadow-[0_0_25px_-5px_var(--color-primary)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_35px_var(--color-primary)] md:flex items-center gap-2 active:scale-95"
          >
            <span className="absolute inset-0 bg-white/20 translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
            <Terminal className="h-3.5 w-3.5 relative z-10" />
            <span className="relative z-10">Initialize</span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={toggleMenu}
            className={`flex h-11 w-11 items-center justify-center rounded-2xl border transition-all duration-300 md:hidden backdrop-blur-xl ${
              isMenuOpen
                ? "border-primary bg-primary/15 text-primary shadow-[0_0_20px_-5px_var(--color-primary)] rotate-90"
                : "border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-primary"
            }`}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Cyber Dropdown */}
      <div
        className={`border-t border-border/60 bg-card/95 backdrop-blur-2xl md:hidden overflow-hidden ${
          isMenuOpen
            ? "max-h-125 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        } transition-all duration-300 ease-in-out`}
      >
        <nav className="px-5 py-6 space-y-4">
          <ul className="flex flex-col gap-2.5">
            {links.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-2xl px-5 py-4 text-xs font-black uppercase tracking-[0.25em] transition-all duration-200 ${
                      isActive
                        ? "bg-primary/15 text-primary border border-primary/30 shadow-[0_0_20px_-5px_var(--color-primary)]"
                        : "text-muted-foreground bg-card/40 hover:bg-muted hover:text-foreground border border-border/80"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-2">
                        {isActive && (
                          <Zap className="h-3.5 w-3.5 text-primary" />
                        )}
                        {link.name}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)] animate-pulse" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <Link
            to="/contact"
            onClick={() => setIsMenuOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-primary px-5 py-4 text-xs font-black uppercase tracking-[0.25em] text-primary-foreground shadow-[0_0_20px_-5px_var(--color-primary)] transition-all duration-300 active:scale-95"
          >
            <Terminal className="h-4 w-4" />
            Initialize Connection
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
