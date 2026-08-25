import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from "lucide-react";

export const PopoverItem = ({ popover, onDismiss }) => {
  const { id, message, type, duration } = popover;
  const [progress, setProgress] = useState(100);

  const toastStyles = {
    success: {
      container: "border-green-500/30 bg-green-500/10 text-green-500",
      iconContainer:
        "bg-green-500/20 text-green-500 border border-green-500/30",
      progress: "bg-green-500",
    },
    danger: {
      container: "border-red-500/30 bg-red-500/10 text-red-500",
      iconContainer: "bg-red-500/20 text-red-500 border border-red-500/30",
      progress: "bg-red-500",
    },
    warning: {
      container: "border-amber-500/30 bg-amber-500/10 text-amber-500",
      iconContainer:
        "bg-amber-500/20 text-amber-500 border border-amber-500/30",
      progress: "bg-amber-500",
    },
    info: {
      container: "border-blue-500/30 bg-blue-500/10 text-blue-500",
      iconContainer: "bg-blue-500/20 text-blue-500 border border-blue-500/30",
      progress: "bg-blue-500",
    },
  };

  const currentStyle = toastStyles[type] || toastStyles.success;

  useEffect(() => {
    const startTime = Date.now();

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, 100 - (elapsed / duration) * 100);
      setProgress(remaining);
    }, 50);

    const timer = setTimeout(() => {
      onDismiss(id);
    }, duration);

    return () => {
      clearTimeout(timer);
      clearInterval(progressInterval);
    };
  }, [id, duration, onDismiss]);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`w-full max-w-sm overflow-hidden rounded-3xl border bg-card/90 backdrop-blur-xl shadow-2xl transition-all duration-300 ${currentStyle.container}`}
    >
      <div className="flex items-start gap-3.5 p-4 sm:p-5">
        {/* Icon */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${currentStyle.iconContainer}`}
        >
          {type === "success" && <CheckCircle2 className="h-5 w-5" />}
          {type === "danger" && <XCircle className="h-5 w-5" />}
          {type === "warning" && <AlertTriangle className="h-5 w-5" />}
          {type === "info" && <Info className="h-5 w-5" />}
        </div>

        {/* Text Content */}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-black uppercase tracking-widest text-foreground italic">
            {type}
          </p>
          <p className="mt-1 wrap-break-word text-xs font-medium uppercase tracking-wider text-muted-foreground opacity-90 leading-relaxed">
            {message}
          </p>
        </div>

        {/* Dismiss Button */}
        <button
          type="button"
          onClick={() => onDismiss(id)}
          aria-label="Close notification"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-muted/50 text-muted-foreground border border-border backdrop-blur-md transition-all hover:bg-muted hover:text-foreground cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-border/40">
        <div
          className={`h-full transition-all duration-75 ${currentStyle.progress}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

const Popover = ({ popovers, onDismiss }) => {
  const [portalRoot, setPortalRoot] = useState(null);

  useEffect(() => {
    setPortalRoot(document.getElementById("popover") || document.body);
  }, []);

  if (!portalRoot || popovers.length === 0) return null;

  return createPortal(
    <div className="fixed bottom-6 left-6 z-50 flex w-[calc(100%-3rem)] max-w-sm flex-col gap-3 pointer-events-auto">
      {popovers.map((popover) => (
        <PopoverItem key={popover.id} popover={popover} onDismiss={onDismiss} />
      ))}
    </div>,
    portalRoot,
  );
};

export default Popover;
