import React from "react";
import { FolderGit2, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import MainLayout from "../layout/MainLayout";

const projects = [
  {
    title: "QuickBite Delivery System",
    badge: "Full-Stack",
    description:
      "A complete food ordering web application built with PHP, Laravel, and Filament v3, featuring menu management and Paystack payment workflows.",
    tech: ["Laravel", "Filament v3", "Paystack API", "MySQL"],
  },
  {
    title: "Sharpman Brand Identity",
    badge: "Design & UI",
    description:
      "A multi-platform launch strategy and dark-mode design system featuring neon cyan/yellow accents and responsive React components.",
    tech: ["React", "Tailwind CSS", "Zustand", "Lucide Icons"],
  },
];

const Projects = () => {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                <Sparkles className="h-3 w-3" />
                Portfolio
              </span>
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight italic text-foreground sm:text-2xl">
              Featured Works.
            </h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
              Selected applications and brand systems built in public.
            </p>

            {/* Project List */}
            <div className="mt-6 space-y-4">
              {projects.map((project, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-5 sm:p-6 shadow-md transition-all hover:border-primary/40 hover:shadow-[0_0_20px_-5px_var(--color-primary)] flex flex-col gap-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="h-5 w-5 text-primary" />
                      <h4 className="text-sm font-black uppercase tracking-tight text-foreground italic">
                        {project.title}
                      </h4>
                    </div>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary font-mono">
                      {project.badge}
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/40 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="rounded-lg border border-border bg-card/80 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-muted-foreground font-mono"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-card/80 px-3.5 py-2 text-[10px] font-black uppercase tracking-wider text-foreground hover:bg-muted hover:border-primary/40 hover:text-primary transition-all active:scale-95"
                    >
                      <span>Explore</span>
                      <ExternalLink className="h-3.5 w-3.5 text-primary" />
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
