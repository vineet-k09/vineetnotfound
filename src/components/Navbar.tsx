import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
}

const SECTIONS = [
  { id: "overview", label: "OVERVIEW" },
  { id: "work", label: "WORK" },
  { id: "projects", label: "PROJECTS" },
  { id: "about", label: "ABOUT" },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    setActiveTab(id);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--bg)]/85 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] py-4 sm:py-[1.1rem] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleNavClick("overview")}
          className="font-display font-extrabold text-[1.1rem] sm:text-[1.2rem] tracking-tight text-[var(--ink)] hover:text-[var(--pink)] transition-colors cursor-pointer"
        >
          vineetnotfound
        </button>

        {/* Desktop & Tablet Navigation (>= 640px) */}
        <nav aria-label="Main" className="hidden sm:flex items-center gap-7">
          {SECTIONS.map((sec) => {
            const isActive = activeTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => handleNavClick(sec.id)}
                className={`relative font-body text-xs tracking-[0.14em] transition-colors cursor-pointer py-1 ${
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
            className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer focus:outline-none flex items-center justify-center ml-1"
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

        {/* Mobile Controls (< 640px) */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light / Dark Mode"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className="p-2 text-[var(--ink)] hover:text-[var(--pink)] transition-colors cursor-pointer focus:outline-none"
          >
            {theme === "dark" ? (
              <Moon className="w-[18px] h-[18px] stroke-[1.75]" />
            ) : (
              <Sun className="w-[18px] h-[18px] stroke-[1.75]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="p-2 rounded-lg border-2 border-[var(--ink)] bg-[var(--panel)] text-[var(--ink)] shadow-[2px_2px_0_var(--ink)] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4 stroke-[2.25]" />
            ) : (
              <Menu className="w-4 h-4 stroke-[2.25]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="sm:hidden px-[clamp(1.1rem,4vw,2.5rem)] pb-4"
          >
            <div className="neo-card-sm p-2 flex flex-col gap-1">
              {SECTIONS.map((sec) => {
                const isActive = activeTab === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => handleNavClick(sec.id)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-[10px] font-body text-xs tracking-[0.14em] transition-colors cursor-pointer flex items-center justify-between ${
                      isActive
                        ? "bg-[var(--lime)] text-[#17122E] font-bold"
                        : "text-[var(--ink)] hover:bg-[var(--bg)] font-semibold"
                    }`}
                  >
                    <span>{sec.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[var(--pink)] border border-[#17122E]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
