import { motion } from "framer-motion";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import useTheme from "../../hooks/useTheme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Toggle dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={toggleTheme}
      className={`relative flex items-center w-14 h-8 p-1 rounded-full
        transition-colors duration-300 focus:outline-none
        focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2
        dark:focus-visible:ring-offset-stone-900
        ${isDark ? "bg-stone-700 justify-end" : "bg-secondary/30 justify-start"}`}>
      <motion.span
        layout
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`flex items-center justify-center w-6 h-6 rounded-full shadow-md
          ${isDark ? "bg-stone-900 text-secondary" : "bg-white text-secondary"}`}>
        {isDark ? <MdDarkMode /> : <MdLightMode />}
      </motion.span>
    </button>
  );
};

export default ThemeToggle;
