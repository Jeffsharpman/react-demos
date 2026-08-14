import React, { useState } from "react";
import Button from "./Button";

const Counter = () => {
  const [Count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setCount((prev) => prev - 1);
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8 sm:px-6 lg:py-12">
      <div className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-card sm:p-8">
        {/* Header */}
        <div className="mb-6 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Counter
          </p>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            {Count}
          </h1>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <Button value="−" handleClick={handleDecrement} />

          <Button value="Reset" handleClick={handleReset} />

          <Button value="+" handleClick={handleIncrement} />
        </div>
      </div>
    </div>
  );
};

export default Counter;
