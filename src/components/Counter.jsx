import React, { useReducer, useState } from "react";
import Button from "./Button";
import { Card, CardDescription, CardHeader } from "./Card";
import { usePopover } from "../libs/PopoverContext";
import { initialState, reducer } from "../libs/CounterReducer";

const Counter = () => {
  // const [count, setCount] = useState(0);
  const [action, setAction] = useState("");

  const [state, dispatch] = useReducer(reducer, initialState)
  const count = state.count;

  const { showPopover } = usePopover();

  const handleIncrement = () => {
    // setCount((prev) => prev + 1);
    dispatch({type: 'increment'})
    setAction("increased");
    showPopover("Counter Increased successfully!", "success");
  };

  const handleDecrement = () => {
    // setCount((prev) => prev - 1);
    dispatch({ type: "decrement" });
    setAction("decreased");
    showPopover("Counter Decreased successfully!", "warning");
  };

  const handleReset = () => {
    // setCount(0);
    dispatch({ type: "reset" });
    setAction("reset");
    showPopover("Counter Reset successfully!", "danger");
  };

  const Message = () => {
    switch (action) {
      case "increased":
        return (
          <CardDescription className="text-primary">
            Counter increased by 1
          </CardDescription>
        );

      case "decreased":
        return (
          <CardDescription className="text-muted-foreground">
            Counter decreased by 1
          </CardDescription>
        );

      case "reset":
        return (
          <CardDescription className="text-muted-foreground">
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
        <CardHeader className="pb-2">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Counter
          </div>
        </CardHeader>

        <Message />
      </div>

      {/* Counter Display */}
      <div className="mb-8 flex justify-center">
        <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-border bg-muted/40 shadow-sm">
          <span className="text-5xl font-bold tracking-tight text-foreground">
            {count}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <Button value="−" handleClick={handleDecrement} />

        <Button value="Reset" handleClick={handleReset} />

        <Button value="+" handleClick={handleIncrement} />
      </div>
    </Card>
  );
};

export default Counter;
