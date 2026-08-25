import React from "react";
import {
  FolderGit2,
  ExternalLink,
  Sparkles,
  Layers,
  Terminal,
  Cpu,
} from "lucide-react";
import MainLayout from "../layout/MainLayout";

const projects = [
  {
    title: "QuickBite Delivery System",
    badge: "Full-Stack",
    description:
      "A complete food ordering web application built with PHP, Laravel, and Filament v3, featuring inventory management, custom role-based access, and Paystack payment workflows.",
    tech: ["Laravel", "Filament v3", "Paystack API", "MySQL"],
  },
  {
    title: "Sharpman Brand Identity",
    badge: "Design & UI",
    description:
      "A multi-platform launch strategy and dark-mode design system featuring neon cyan/yellow accents, custom typography, and responsive state-managed React components.",
    tech: ["React", "Tailwind CSS", "Zustand", "Lucide Icons"],
  },
];

const Projects = () => {
  return (
    <MainLayout>
      <div className="w-full space-y-10 pb-12">
        {/* ==================================================
            PAGE HEADER HERO SECTION
        ================================================== */}
        <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card/40 backdrop-blur-2xl p-6 sm:p-10 shadow-2xl">
          {/* Cybernetic ambient glow effects */}
          <div className="absolute top-0 right-0 -mt-12 -mr-12 h-64 w-64 rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -mb-12 -ml-12 h-64 w-64 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

          <div className="relative z-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_25px_-5px_var(--color-primary)]">
                <FolderGit2 className="h-8 w-8 sm:h-10 sm:w-10 animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                    <Sparkles className="h-3 w-3" />
                    Portfolio Vault // v2.6
                  </span>
                </div>
                <h1 className="text-2xl font-black uppercase tracking-tight italic sm:text-4xl text-foreground">
                  Featured{" "}
                  <span className="text-primary drop-shadow-[0_0_15px_var(--color-primary)]">
                    Works
                  </span>
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm uppercase font-mono tracking-widest text-muted-foreground">
                  Selected database architectures and brand systems built in
                  public.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-4 py-3 shadow-lg font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] animate-ping" />
              Index: Active
            </div>
          </div>
        </div>

        {/* ==================================================
            PROJECTS GRID CONTAINER
        ================================================== */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <Layers className="h-4 w-4 text-primary" />
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-foreground font-mono">
              Deployed Systems & Applications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_35px_-10px_var(--color-primary)] flex flex-col justify-between"
              >
                {/* Subtle top edge glowing accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                        <Terminal className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-black uppercase tracking-tight text-foreground italic group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary font-mono shadow-[0_0_10px_-3px_var(--color-primary)]">
                      {project.badge}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-border/40 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-lg border border-border bg-muted/40 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-muted-foreground font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-primary/40 bg-primary/10 px-4 py-2.5 text-[10px] font-black uppercase tracking-[0.2em] text-primary shadow-[0_0_15px_-5px_var(--color-primary)] hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_25px_var(--color-primary)] transition-all active:scale-95"
                  >
                    <span>Inquire</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Projects;
