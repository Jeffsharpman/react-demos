import React from "react";

const CardHeader = ({ children }) => {
  return (
    <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight text-foreground italic mb-2">
      {children}
    </h2>
  );
};

const CardDescription = ({ children }) => {
  return (
    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-6 opacity-80 leading-relaxed">
      {children}
    </p>
  );
};

const Card = ({ children, className = "" }) => {
  return (
    <div className={`mx-auto w-full max-w-2xl ${className}`}>
      <div className="rounded-3xl border border-border bg-card/80 backdrop-blur-xl p-6 text-card-foreground shadow-xl sm:p-8 transition-all duration-500 hover:border-primary/30">
        {children}
      </div>
    </div>
  );
};

export { Card, CardDescription, CardHeader };
