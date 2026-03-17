"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { cn } from "../../../utils";

export const ThemeToggle = ({ className }: { className?: string }) => {
  const { theme, setTheme } = useTheme();
  return (
    <div
      aria-label="theme-toggle"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
    >
      <span
        className={cn(
          "flex cursor-pointer items-center justify-center rounded-full",
          className,
        )}
      >
        {theme === "light" ? <Moon /> : <Sun />}
      </span>
    </div>
  );
};
