import React from "react";
import {
  Layers,
  Zap,
  Database,
  Layout,
  ShieldCheck,
  Cpu,
  Sparkles,
  Terminal,
} from "lucide-react";
import MainLayout from "../layout/MainLayout";

const skillCategories = [
  {
    title: "Backend Core",
    icon: <Database className="h-5 w-5 text-primary" />,
    skills: ["PHP", "Laravel", "Filament v3", "MySQL", "REST APIs"],
  },
  {
    title: "Frontend Engineering",
    icon: <Layout className="h-5 w-5 text-primary" />,
    skills: ["React", "TypeScript", "Tailwind CSS", "Zustand", "HTML5/CSS3"],
  },
  {
    title: "Tools & Ecosystem",
    icon: <Cpu className="h-5 w-5 text-primary" />,
    skills: [
      "Git & GitHub",
      "XAMPP",
      "Paystack Integration",
      "Vite",
      "Lucide Icons",
    ],
  },
  {
    title: "Brand & Design",
    icon: <Zap className="h-5 w-5 text-primary" />,
    skills: [
      "Dark Mode Aesthetics",
      "Neon Accents",
      "Typography Systems",
      "UI/UX Layouts",
    ],
  },
];

const Skills = () => {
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
                <ShieldCheck className="h-8 w-8 sm:h-10 sm:w-10 animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                    <Sparkles className="h-3 w-3" />
                    Capabilities Index // v2.6
                  </span>
                </div>
                <h1 className="text-2xl font-black uppercase tracking-tight italic sm:text-4xl text-foreground">
                  Technical{" "}
                  <span className="text-primary drop-shadow-[0_0_15px_var(--color-primary)]">
                    Stack
                  </span>
                </h1>
                <p className="mt-1.5 text-xs sm:text-sm uppercase font-mono tracking-widest text-muted-foreground">
                  Tools, languages, and frameworks powering the Sharpman
                  ecosystem.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start md:self-auto rounded-2xl border border-border bg-card/60 backdrop-blur-xl px-4 py-3 shadow-lg font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)] animate-ping" />
              Diagnostic: Optimal
            </div>
          </div>
        </div>

        {/* ==================================================
            SKILLS MATRIX GRID
        ================================================== */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-1">
            <Terminal className="h-4 w-4 text-primary" />
            <h2 className="text-xs font-black uppercase tracking-[0.3em] text-foreground font-mono">
              System Competency Breakdown
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-3xl border border-border/80 bg-card/50 backdrop-blur-xl p-6 sm:p-8 shadow-xl transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_35px_-10px_var(--color-primary)]"
              >
                {/* Subtle top edge glowing accent line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-primary/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_-3px_var(--color-primary)]">
                    {cat.icon}
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-[0.2em] text-foreground italic group-hover:text-primary transition-colors">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center rounded-xl border border-border/80 bg-card/80 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground shadow-sm hover:border-primary/40 hover:text-foreground transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Skills;
