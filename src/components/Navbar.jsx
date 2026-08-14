import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const links = [
    { name: "Home", href: "#", active: true },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 text-foreground backdrop-blur-xl">
      {/* Navbar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Logo */}
        <a
          href="#"
          className="group flex items-center"
          aria-label="Sharpman Home"
        >
          <span className="text-xl font-black tracking-[-0.04em] sm:text-2xl">
            <span className="text-primary">SHARP</span>
            <span className="text-foreground">MAN</span>
          </span>

          <span className="ml-2 h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--color-primary)] transition-all duration-300 group-hover:scale-150" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex md:items-center">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`relative block rounded-lg px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    link.active
                      ? "text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  {link.name}

                  {link.active && (
                    <span className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:brightness-95 hover:shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_25%,transparent)] md:block"
        >
          Get Started
        </a>

        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={toggleMenu}
          className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-300 md:hidden ${
            isMenuOpen
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-muted text-muted-foreground hover:border-primary/40 hover:text-primary"
          }`}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`border-t border-border bg-background md:hidden ${
          isMenuOpen
            ? "max-h-[500px] opacity-100"
            : "pointer-events-none max-h-0 overflow-hidden opacity-0"
        } transition-all duration-300 ease-in-out`}
      >
        <nav className="px-4 py-4 sm:px-6">
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-all duration-200 ${
                    link.active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  }`}
                >
                  <span>{link.name}</span>

                  {link.active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setIsMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3.5 text-sm font-bold text-primary-foreground transition-all duration-300 hover:brightness-95 hover:shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_25%,transparent)]"
          >
            Get Started
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
