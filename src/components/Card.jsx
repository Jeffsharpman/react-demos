import React from "react";

const CardHeader = ({ children }) => {
  return <h1 className="text-2xl font-bold tracking-tight">{children}</h1>;
};
const CardDescription = ({ children }) => {
  return <p className="mt-1 text-sm text-muted-foreground">{children}</p>;
};

const Card = ({ children }) => {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-card sm:p-8">
        {children}
      </div>
    </div>
  );
};

export {Card, CardDescription, CardHeader};
