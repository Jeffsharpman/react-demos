import React from "react";
import { Terminal, Code2, Cpu, Sparkles, Award } from "lucide-react";
import MainLayout from "../layout/MainLayout";

const About = () => {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header Bio Card */}
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
          <div className="absolute top-0 right-0 -mt-8 -mr-8 h-32 w-32 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
              <Terminal className="h-8 w-8" />
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                  <Sparkles className="h-3 w-3" />
                  Full-Stack Architect
                </span>
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight italic sm:text-2xl text-foreground">
                Oyenuga Joshua <span className="text-primary">(Sharpman)</span>
              </h3>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                Web Developer & Brand Identity Builder
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs font-medium leading-relaxed text-muted-foreground sm:text-sm">
            Specializing in building robust database-driven backend
            architectures using PHP, Laravel, and Filament, combined with
            high-performance, immersive React & Tailwind front-end experiences.
            Dedicated to dark-mode cyberpunk aesthetics, crisp typography, and
            seamless state-managed UI components.
          </p>
        </div>

        {/* Core Specializations Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-5 shadow-lg">
            <div className="flex items-center gap-2.5 mb-3 text-primary">
              <Code2 className="h-5 w-5" />
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground italic">
                Backend Systems
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Architecting secure role-based access controls, custom relation
              managers, and Paystack API payment workflows.
            </p>
          </div>

          <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-5 shadow-lg">
            <div className="flex items-center gap-2.5 mb-3 text-primary">
              <Cpu className="h-5 w-5" />
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground italic">
                Frontend Craft
              </h4>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Constructing responsive interfaces with React, TypeScript,
              Zustand, and Lucide vector icon systems.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default About;
