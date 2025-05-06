// src/components/ThemeToggleButton.tsx
import { useTheme } from "@/components/theme-provider";
import { Moon, Sun } from "lucide-react"; // Optional icons, can be replaced

export function ThemeToggleButton() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded bg-primary text-white dark:bg-white dark:text-black transition duration-300"
    >
      {theme === "dark" ? (
        <span className="flex items-center gap-1"><Sun size={16} /> Light Mode</span>
      ) : (
        <span className="flex items-center gap-1"><Moon size={16} /> Dark Mode</span>
      )}
    </button>
  );
}
