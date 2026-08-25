import React from "react";
import { Sparkles, Terminal, Globe, Share2, Code2 } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mx-auto w-full max-w-2xl px-4 pb-8 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/65 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
        {/* Background Ambient Glow */}
        <div className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Brand Info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-primary/15 border border-primary/30 text-primary shadow-[0_0_15px_-5px_var(--color-primary)]">
                <Terminal className="h-3.5 w-3.5" />
              </span>
              <span className="text-xs font-black uppercase tracking-[0.2em] text-foreground italic">
                Sharpman<span className="text-primary">.dev</span>
              </span>
            </div>
            <p className="mt-2 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
              Full-Stack Craft & Brand Identity
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-muted hover:text-primary hover:shadow-[0_0_15px_-3px_var(--color-primary)] active:scale-95 cursor-pointer"
            >
              <Code2 className="h-4 w-4" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-muted hover:text-primary hover:shadow-[0_0_15px_-3px_var(--color-primary)] active:scale-95 cursor-pointer"
            >
              <Share2 className="h-4 w-4" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-card/80 text-foreground backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-muted hover:text-primary hover:shadow-[0_0_15px_-3px_var(--color-primary)] active:scale-95 cursor-pointer"
            >
              <Globe className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="my-5 h-px w-full bg-border/60" />

        {/* Copyright & Built With */}
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-[10px] font-black uppercase tracking-widest text-muted-foreground">
            © {currentYear} ALL RIGHTS RESERVED.
          </p>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/40 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-muted-foreground backdrop-blur-sm">
            <span>Built with</span>
            <Sparkles className="h-3 w-3 text-primary animate-pulse" />
            <span className="text-foreground">React & Tailwind</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
