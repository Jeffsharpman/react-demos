import React, { useEffect, useRef, useState } from "react";
import { Card, CardDescription, CardHeader } from "./Card";
import {usePopover} from '../libs/PopoverContext'

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);
  const [laps, setLaps] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const { showPopover } = usePopover();

  useEffect(() => {
    if (isRunning) {
      // const startTime = Date.now() - time;
      timerRef.current = setInterval(() => {
        // setTime(Date.now() - startTime);
        setTime((prev) => prev + 1);
      }, 10); // 10ms tick rate for millisecond tracking
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    showPopover(
      `Timer is ${isRunning ? "Paused" : "Running"}`,
      `${isRunning ? "warning" : "success"}`,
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
    showPopover('Timer was Reset', 'danger');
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
    <Card className="mx-auto w-full max-w-md border-border bg-card text-card-foreground shadow-card">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Stopwatch
            </h2>
            <CardDescription className="mt-1 text-xs text-muted-foreground"></CardDescription>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
              isRunning
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-muted text-muted-foreground border border-border"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isRunning
                  ? "bg-primary shadow-[0_0_8px_var(--color-primary)] animate-pulse"
                  : "bg-muted-foreground"
              }`}
            />
            {isRunning ? "Running" : "Paused"}
          </span>
        </div>
      </CardHeader>

      {/* Timer Display */}
      <div className="my-6 flex items-baseline justify-center gap-1 rounded-2xl border border-border bg-background py-8 text-center shadow-inner">
        <span className="font-mono text-5xl font-black tracking-tight text-foreground sm:text-6xl">
          {minutes}:{seconds}
        </span>
        <span className="font-mono text-2xl font-bold text-primary sm:text-3xl">
          .{ms}
        </span>
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTimer}
          className={`flex-1 rounded-xl px-4 py-3 text-sm font-bold transition-all duration-300 ${
            isRunning
              ? "bg-warning text-warning-foreground hover:brightness-95 hover:shadow-[0_0_15px_color-mix(in_srgb,var(--color-warning)_25%,transparent)]"
              : "bg-primary text-primary-foreground hover:brightness-95 hover:shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_25%,transparent)]"
          }`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        <button
          type="button"
          onClick={recordLap}
          disabled={!isRunning}
          className="rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-all duration-200 hover:bg-accent disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Lap
        </button>

        <button
          type="button"
          onClick={resetTimer}
          disabled={time === 0 && laps.length === 0}
          className="rounded-xl bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive transition-all duration-200 hover:bg-destructive hover:text-destructive-foreground disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Reset
        </button>
      </div>

      {/* Laps Section */}
      {laps.length > 0 && (
        <div className="mt-6 border-t border-border pt-4">
          <div className="mb-3 flex items-center justify-between text-xs font-semibold text-muted-foreground">
            <span>Lap History</span>
            <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px]">
              {laps.length} {laps.length === 1 ? "lap" : "laps"}
            </span>
          </div>

          <ul className="max-h-44 space-y-2 overflow-y-auto pr-1">
            {laps.map((lapTime, index) => {
              const lapFormatted = formatTime(lapTime);
              return (
                <li
                  key={index}
                  className="flex items-center justify-between rounded-lg border border-border/50 bg-muted/40 px-3.5 py-2 text-xs font-medium"
                >
                  <span className="text-muted-foreground">
                    Lap {laps.length - index}
                  </span>
                  <span className="font-mono font-bold text-foreground">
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
