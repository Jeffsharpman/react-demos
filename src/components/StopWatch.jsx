import React, { useEffect, useRef, useState } from "react";
import { Card, CardDescription, CardHeader } from "./Card";
import { usePopover } from "../libs/PopoverContext";
import { Timer, Play, Pause, Flag, RotateCcw, History } from "lucide-react";

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);
  const [laps, setLaps] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const { showPopover } = usePopover();

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10); // 10ms tick rate for millisecond tracking
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const toggleTimer = () => {
    const nextState = !isRunning;
    setIsRunning(nextState);
    showPopover(
      `Timer is ${nextState ? "Running" : "Paused"}`,
      nextState ? "success" : "warning",
    );
  };

  const recordLap = () => {
    if (isRunning) {
      setLaps((prev) => [time, ...prev]);
      showPopover("Lap is successfully saved", "info");
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    showPopover("Timer was Reset", "danger");
  };

  const formatTime = (timeInMs) => {
    const minutes = Math.floor(timeInMs / 60000);
    const seconds = Math.floor((timeInMs % 60000) / 1000);
    const milliseconds = Math.floor((timeInMs % 1000) / 10);

    const pad = (num) => String(num).padStart(2, "0");

    return {
      minutes: pad(minutes),
      seconds: pad(seconds),
      ms: pad(milliseconds),
    };
  };

  const { minutes, seconds, ms } = formatTime(time);

  return (
    <Card className="mx-auto w-full max-w-md border-border bg-card/90 backdrop-blur-xl text-card-foreground shadow-2xl rounded-3xl p-6 sm:p-8">
      {/* Header */}
      <CardHeader className="p-0 pb-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span className="mb-2 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-primary shadow-[0_0_20px_-5px_var(--color-primary)]">
              Utility
            </span>
            <h2 className="text-xl font-black uppercase tracking-tight text-foreground italic sm:text-2xl">
              Stopwatch.
            </h2>
            <CardDescription className="mt-1 text-xs uppercase tracking-wider opacity-80">
              Precise time tracking and interval logging.
            </CardDescription>
          </div>

          <span
            className={`inline-flex items-center gap-2 rounded-2xl border px-3.5 py-1.5 text-xs font-black uppercase tracking-widest backdrop-blur-md transition-all ${
              isRunning
                ? "border-primary/40 bg-primary/10 text-primary shadow-[0_0_15px_-5px_var(--color-primary)]"
                : "border-border bg-card/60 text-muted-foreground"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isRunning
                  ? "bg-primary shadow-[0_0_10px_var(--color-primary)] animate-pulse"
                  : "bg-muted-foreground"
              }`}
            />
            {isRunning ? "Running" : "Paused"}
          </span>
        </div>
      </CardHeader>

      {/* Timer Display */}
      <div className="my-6 flex items-baseline justify-center gap-1 rounded-3xl border border-border bg-card/60 backdrop-blur-md py-10 text-center shadow-inner">
        <span className="font-mono text-5xl font-black italic tracking-tighter text-foreground sm:text-6xl">
          {minutes}:{seconds}
        </span>
        <span className="font-mono text-2xl font-black italic tracking-tighter text-primary sm:text-3xl">
          .{ms}
        </span>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={toggleTimer}
          className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-black uppercase tracking-widest transition-all duration-300 cursor-pointer active:scale-95 shadow-lg ${
            isRunning
              ? "border border-amber-500/30 bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 shadow-amber-500/10"
              : "border border-primary/30 bg-primary text-primary-foreground hover:brightness-110 shadow-primary/25"
          }`}
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-4 w-4 fill-current" />
              <span>Start</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={recordLap}
          disabled={!isRunning}
          className="flex items-center justify-center gap-2 rounded-2xl border border-border bg-card/60 px-5 py-3.5 text-xs font-black uppercase tracking-widest text-foreground backdrop-blur-md transition-all duration-300 hover:bg-muted hover:border-primary/30 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <Flag className="h-4 w-4 text-muted-foreground" />
          <span>Lap</span>
        </button>

        <button
          type="button"
          onClick={resetTimer}
          disabled={time === 0 && laps.length === 0}
          className="flex items-center justify-center gap-2 rounded-2xl border border-destructive/20 bg-destructive/10 px-5 py-3.5 text-xs font-black uppercase tracking-widest text-destructive backdrop-blur-md transition-all duration-300 hover:bg-destructive hover:text-destructive-foreground active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset</span>
        </button>
      </div>

      {/* Laps Section */}
      {laps.length > 0 && (
        <div className="mt-8 border-t border-border pt-6">
          <div className="mb-4 flex items-center justify-between text-xs font-black uppercase tracking-widest text-muted-foreground">
            <div className="flex items-center gap-2">
              <History className="h-4 w-4" />
              <span>Lap History</span>
            </div>
            <span className="rounded-xl border border-border bg-card/60 px-3 py-1 font-mono text-[10px] text-primary">
              {laps.length} {laps.length === 1 ? "lap" : "laps"}
            </span>
          </div>

          <ul className="max-h-48 space-y-2.5 overflow-y-auto pr-1">
            {laps.map((lapTime, index) => {
              const lapFormatted = formatTime(lapTime);
              return (
                <li
                  key={index}
                  className="flex items-center justify-between rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md px-4 py-3 text-xs font-black uppercase tracking-wider transition-all hover:border-primary/30"
                >
                  <span className="text-muted-foreground italic">
                    Lap {laps.length - index}
                  </span>
                  <span className="font-mono font-black tracking-tight text-foreground">
                    {lapFormatted.minutes}:{lapFormatted.seconds}.
                    <span className="text-primary">{lapFormatted.ms}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default StopWatch;
