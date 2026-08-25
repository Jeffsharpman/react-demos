import React from "react";
import { CheckCircle2 } from "lucide-react";

const EmptyState = ({ header, description }) => {
  return (
    <div className="rounded-3xl border border-dashed border-border/80 bg-card/40 px-6 py-12 text-center backdrop-blur-md transition-all duration-300 hover:border-primary/40">
      {/* Icon Container */}
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
        <CheckCircle2 className="w-6 h-6" />
      </div>

      {/* Header */}
      <h2 className="text-base font-black uppercase tracking-tight text-foreground italic">
        {header}
      </h2>

      {/* Description */}
      <p className="mt-2 text-xs font-medium text-muted-foreground uppercase tracking-wider opacity-80 max-w-xs mx-auto leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;
