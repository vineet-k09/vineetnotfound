import React, { useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { WorkSection } from "./components/WorkSection";
import { ProjectsGrid } from "./components/ProjectsGrid";
import { AboutSection } from "./components/AboutSection";
import { Footer } from "./components/Footer";
import { ScrollIndicator } from "./components/ScrollIndicator";

export default function App() {
  const [activeTab, setActiveTab] = useState("overview");
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Sync theme attribute & dark class with CSS custom properties from 2.html
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Automatically update active nav link when scrolling through sections
  useEffect(() => {
    const sectionIds = ["overview", "work", "projects", "about"];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(sectionIds[i]);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    if (id === "overview") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] transition-colors duration-300 relative">
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavClick}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="flex-1">
        <HeroSection onNavigate={handleNavClick} />
        <WorkSection />
        <ProjectsGrid />
        <AboutSection />
      </main>

      <Footer />

      <ScrollIndicator onScrollDown={() => handleNavClick("work")} />
    </div>
  );
}
