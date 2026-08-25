import { useEffect, useState } from "react";
import { usePopover } from "../libs/PopoverContext";
import { Sun, Moon } from "lucide-react";

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    const theme = localStorage.getItem("isDark");
    return theme ? JSON.parse(theme) : false;
  });

  const { showPopover } = usePopover();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextTheme = !isDark;
    localStorage.setItem("isDark", JSON.stringify(nextTheme));
    setIsDark(nextTheme);

    showPopover(
      `Theme was changed to ${nextTheme ? "Dark" : "Light"} mode`,
      nextTheme ? "success" : "info",
    );
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-card/60 text-foreground backdrop-blur-xl shadow-lg transition-all duration-300 hover:border-primary/40 hover:bg-muted hover:shadow-[0_0_20px_-5px_var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer active:scale-95"
    >
      {isDark ? (
        <Sun className="h-5 w-5 text-primary transition-transform duration-300 rotate-0 hover:rotate-45" />
      ) : (
        <Moon className="h-5 w-5 text-foreground transition-transform duration-300 -rotate-12 hover:rotate-0" />
      )}
    </button>
  );
};

export default ThemeToggle;
