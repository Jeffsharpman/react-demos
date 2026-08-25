import React, { useReducer, useState } from "react";
import Button from "./Button";
import { Card, CardDescription, CardHeader } from "./Card";
import { usePopover } from "../libs/PopoverContext";
import { initialState, reducer } from "../libs/CounterReducer";

const Counter = () => {
  const [action, setAction] = useState("");
  const [state, dispatch] = useReducer(reducer, initialState);
  const count = state.count;

  const { showPopover } = usePopover();

  const handleIncrement = () => {
    dispatch({ type: "increment" });
    setAction("increased");
    showPopover("Counter Increased successfully!", "success");
  };

  const handleDecrement = () => {
    dispatch({ type: "decrement" });
    setAction("decreased");
    showPopover("Counter Decreased successfully!", "warning");
  };

  const handleReset = () => {
    dispatch({ type: "reset" });
    setAction("reset");
    showPopover("Counter Reset successfully!", "danger");
  };

  const Message = () => {
    switch (action) {
      case "increased":
        return (
          <CardDescription className="text-primary font-bold">
            Counter increased by 1
          </CardDescription>
        );

      case "decreased":
        return (
          <CardDescription className="text-muted-foreground font-bold">
            Counter decreased by 1
          </CardDescription>
        );

      case "reset":
        return (
          <CardDescription className="text-muted-foreground font-bold">
            Counter was reset
          </CardDescription>
        );

      default:
        return (
          <CardDescription>
            Use the controls below to change the counter.
          </CardDescription>
        );
    }
  };

  return (
    <Card>
      {/* Header */}
      <div className="mb-8 text-center">
        <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
          State Module
        </span>
        <CardHeader>Live Counter.</CardHeader>
        <Message />
      </div>

      {/* Counter Display */}
      <div className="mb-8 flex justify-center">
        <div className="flex h-36 w-36 items-center justify-center rounded-3xl border border-border bg-muted/40 shadow-xl backdrop-blur-md">
          <span className="text-6xl font-black italic tracking-tighter text-foreground">
            {count}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-3">
        <Button value="−" handleClick={handleDecrement} variant="warning" />
        <Button value="Reset" handleClick={handleReset} variant="destructive" />
        <Button value="+" handleClick={handleIncrement} variant="primary" />
      </div>
    </Card>
  );
};

export default Counter;
