import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
}) => {
  const sections = [
    { id: "overview", label: "OVERVIEW" },
    { id: "work", label: "WORK" },
    { id: "projects", label: "PROJECTS" },
    { id: "about", label: "ABOUT" },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--bg)]/85 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] py-[1.1rem] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick("overview")}
          className="font-display font-extrabold text-[1.2rem] tracking-tight text-[var(--ink)] hover:text-[var(--pink)] transition-colors cursor-pointer"
        >
          vineetnotfound
        </button>

        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-7">
          {sections.map((sec) => {
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleNavClick(sec.id)}
                className={`relative font-body text-[11px] sm:text-xs tracking-[0.14em] transition-colors cursor-pointer py-1 ${
                  isActive
                    ? "text-[var(--ink)] font-bold"
                    : "text-[var(--muted)] hover:text-[var(--pink)] font-semibold"
                }`}
              >
                {sec.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--pink)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light / Dark Mode"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer focus:outline-none flex items-center justify-center ml-0.5 sm:ml-1"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.div
                  key="moon"
                  initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <Moon className="w-4 h-4 stroke-[1.75] text-[var(--ink)] hover:text-[var(--pink)]" />
                </motion.div>
              ) : (
                <motion.div
                  key="sun"
                  initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                  animate={{ rotate: 0, scale: 1, opacity: 1 }}
                  exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <Sun className="w-4 h-4 stroke-[1.75] text-[var(--ink)] hover:text-[var(--pink)]" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </nav>
      </div>
    </header>
  );
};
