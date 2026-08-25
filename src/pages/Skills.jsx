import React from "react";
import { Layers, Zap, Database, Layout, ShieldCheck, Cpu } from "lucide-react";
import MainLayout from "../layout/MainLayout";

const skillCategories = [
  {
    title: "Backend Core",
    icon: <Database className="h-4 w-4 text-primary" />,
    skills: ["PHP", "Laravel", "Filament v3", "MySQL", "REST APIs"],
  },
  {
    title: "Frontend Engineering",
    icon: <Layout className="h-4 w-4 text-primary" />,
    skills: ["React", "TypeScript", "Tailwind CSS", "Zustand", "HTML5/CSS3"],
  },
  {
    title: "Tools & Ecosystem",
    icon: <Cpu className="h-4 w-4 text-primary" />,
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
    icon: <Zap className="h-4 w-4 text-primary" />,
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
      <div className="space-y-6">
        <div className="rounded-2xl border border-border/80 bg-card/60 backdrop-blur-xl p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary">
              <ShieldCheck className="h-3 w-3" />
              Capabilities
            </span>
          </div>
          <h3 className="text-xl font-black uppercase tracking-tight italic text-foreground sm:text-2xl">
            Technical Stack.
          </h3>
          <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
            Tools, languages, and frameworks powering the Sharpman ecosystem.
          </p>

          {/* Categories Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skillCategories.map((cat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-5 shadow-md transition-all hover:border-primary/40 hover:shadow-[0_0_20px_-5px_var(--color-primary)]"
              >
                <div className="flex items-center gap-2 mb-3">
                  {cat.icon}
                  <h4 className="text-xs font-black uppercase tracking-[0.2em] text-foreground italic">
                    {cat.title}
                  </h4>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center rounded-xl border border-border bg-card/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-muted-foreground shadow-sm"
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
