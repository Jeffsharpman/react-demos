import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export const PopoverItem = ({ popover, onDismiss }) => {
  const { id, message, type, duration } = popover;
  const [progress, setProgress] = useState(100);

  const toastStyles = {
    success: {
      container: "border-green-500/20 bg-green-50 dark:bg-green-950/30",
      icon: "bg-green-500/10 text-green-600 dark:text-green-400",
      title: "text-green-700 dark:text-green-400",
      message: "text-green-700/80 dark:text-green-400/80",
      progress: "bg-green-500",
    },
    danger: {
      container: "border-red-500/20 bg-red-50 dark:bg-red-950/30",
      icon: "bg-red-500/10 text-red-600 dark:text-red-400",
      title: "text-red-700 dark:text-red-400",
      message: "text-red-700/80 dark:text-red-400/80",
      progress: "bg-red-500",
    },
    warning: {
      container: "border-yellow-500/20 bg-yellow-50 dark:bg-yellow-950/30",
      icon: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
      title: "text-yellow-700 dark:text-yellow-400",
      message: "text-yellow-700/80 dark:text-yellow-400/80",
      progress: "bg-yellow-500",
    },
    info: {
      container: "border-blue-500/20 bg-blue-50 dark:bg-blue-950/30",
      icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
      title: "text-blue-700 dark:text-blue-400",
      message: "text-blue-700/80 dark:text-blue-400/80",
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
      className={`w-full max-w-sm overflow-hidden rounded-xl border shadow-xl transition-all duration-200 ${currentStyle.container}`}
    >
      <div className="flex items-start gap-3 p-4">
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${currentStyle.icon}`}
        >
          {type === "success" && <span className="text-sm font-bold">✓</span>}
          {type === "danger" && <span className="text-sm font-bold">!</span>}
          {type === "warning" && <span className="text-sm font-bold">!</span>}
          {type === "info" && <span className="text-sm font-bold">i</span>}
        </div>

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold capitalize ${currentStyle.title}`}
          >
            {type}
          </p>
          <p
            className={`mt-1 break-words text-sm leading-5 ${currentStyle.message}`}
          >
            {message}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onDismiss(id)}
          aria-label="Close notification"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-muted-foreground transition hover:bg-black/5 hover:text-foreground dark:hover:bg-white/10"
        >
          ×
        </button>
      </div>

      <div className="h-1 w-full bg-black/5 dark:bg-white/5">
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
    <div className="fixed bottom-5 left-5 z-50 flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2 pointer-events-auto">
      {popovers.map((popover) => (
        <PopoverItem key={popover.id} popover={popover} onDismiss={onDismiss} />
      ))}
    </div>,
    portalRoot,
  );
};

export default Popover;
