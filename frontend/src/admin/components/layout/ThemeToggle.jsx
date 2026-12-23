import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-outline-subtle bg-obsidian-elevated text-ink-primary transition-colors duration-state-change hover:border-violet-accent ${className}`}
    >
      <Sun
        size={18}
        aria-hidden="true"
        className={`absolute transition-[transform,opacity] duration-300 motion-reduce:transition-none ${
          dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"
        }`}
      />
      <Moon
        size={18}
        aria-hidden="true"
        className={`absolute transition-[transform,opacity] duration-300 motion-reduce:transition-none ${
          dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
        }`}
      />
    </button>
  );
}
