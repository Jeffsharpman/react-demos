import React from "react";
import {
  Terminal,
  Code2,
  Cpu,
  Sparkles,
  Award,
  ShieldCheck,
  Zap,
  Layers,
  Globe,
} from "lucide-react";
import MainLayout from "../layout/MainLayout";

const About = () => {
  return (
    <MainLayout>
      <div className="w-full space-y-10 pb-12">
        {/* ==================================================
            PAGE HEADER / HERO SECTION
        ================================================== */}
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/40 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl">
          {/* Cybernetic ambient glow */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_25px_-5px_var(--color-primary)]">
                <Terminal className="h-8 w-8 sm:h-10 sm:w-10 animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                    <Sparkles className="h-3 w-3" />
                    System Profile // v2.6
                  </span>
                </div>
                <h1 className="text-2xl font-black uppercase tracking-tight italic sm:text-4xl text-foreground">
                  Oyenuga Joshua{" "}
                  <span className="text-primary drop-shadow-[0_0_15px_var(--color-primary)]">
                    (Sharpman)
                  </span>
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm uppercase font-mono tracking-widest text-muted-foreground">
                  Full-Stack Web Architect & Brand Identity Builder
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-4 py-3 shadow-lg font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981] animate-pulse" />
              Status: Operational
            </div>
          </div>

          <div className="mt-8 border-t border-border/60 pt-6">
            <p className="text-xs font-medium leading-relaxed text-muted-foreground sm:text-sm md:text-base max-w-3xl">
              Specializing in engineering robust, database-driven backend
              architectures utilizing{" "}
              <span className="text-foreground font-semibold">
                PHP, Laravel, and Filament
              </span>
              , seamlessly integrated with high-performance, immersive{" "}
              <span className="text-foreground font-semibold">
                React & Tailwind
              </span>{" "}
              front-end experiences. Dedicated to strict dark-mode cyberpunk
              aesthetics, crisp typography, and fluid state management.
            </p>
          </div>
        </div>

        {/* ==================================================
            CORE SPECIALIZATIONS & TECH DOMAINS
        ================================================== */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <Zap className="h-4 w-4 text-primary" />
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-foreground font-mono">
              Core Architecture & Technical Domains
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Backend Domain */}
            <div className="group rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-10px_var(--color-primary)]">
              <div className="flex items-center gap-3 mb-4 text-primary">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_15px_-3px_var(--color-primary)]">
                  <Code2 className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground italic">
                  Backend & Database Systems
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Designing scalable backends with advanced role-based access
                control (RBAC), custom relation managers, and secure online
                transaction processing pipelines.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                {["PHP", "Laravel", "Filament v3", "MySQL", "Paystack API"].map(
                  (tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ),
                )}
              </div>
            </div>

            {/* Frontend Domain */}
            <div className="group rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_30px_-10px_var(--color-primary)]">
              <div className="flex items-center gap-3 mb-4 text-primary">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 shadow-[0_0_15px_-3px_var(--color-primary)]">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground italic">
                  Frontend Engineering & Craft
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Crafting blazing-fast, responsive user interfaces with modular
                component architectures, persistent state patterns, and clean
                vector icon integrations.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 border-t border-border/40">
                {[
                  "React",
                  "TypeScript",
                  "Tailwind CSS",
                  "Zustand",
                  "Lucide Icons",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-border bg-muted/50 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-wider text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ==================================================
            BRAND PHILOSOPHY / WORK ETHIC
        ================================================== */}
        <div className="rounded-3xl border border-border/80 bg-card/40 backdrop-blur-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-2 mb-6">
            <ShieldCheck className="h-4 w-4 text-primary" />
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-foreground font-mono">
              Development Philosophy & Aesthetic Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="text-primary font-mono text-xs font-black uppercase tracking-wider">
                01 // Precision
              </div>
              <h4 className="text-xs font-black uppercase tracking-wide text-foreground">
                Clean Codebases
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Writing maintainable, heavily structured logic built on modern
                framework paradigms and version-controlled environments.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-primary font-mono text-xs font-black uppercase tracking-wider">
                02 // Cyber Aesthetic
              </div>
              <h4 className="text-xs font-black uppercase tracking-wide text-foreground">
                Immersive UI/UX
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Prioritizing dark-mode excellence, glowing neon accents, sharp
                typography, and glassmorphism elements.
              </p>
            </div>

            <div className="space-y-2">
              <div className="text-primary font-mono text-xs font-black uppercase tracking-wider">
                03 // Identity
              </div>
              <h4 className="text-xs font-black uppercase tracking-wide text-foreground">
                Brand in Public
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Unifying technical engineering with cohesive brand identity
                systems under the Sharpman banner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default About;
