import React, { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ScrollIndicatorProps {
  theme: "dark" | "light";
  onScrollDown?: () => void;
}

const SCROLL_HIDE_THRESHOLD = 0.05;

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  theme,
  onScrollDown,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const gradientId = useId();
  const isDark = theme === "dark";

  useEffect(() => {
    const updateVisibility = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setIsVisible(false);
        return;
      }

      const scrollProgress = window.scrollY / scrollableHeight;
      setIsVisible(scrollProgress < SCROLL_HIDE_THRESHOLD);
    };

    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    updateVisibility();

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 sm:bottom-8 inset-x-0 z-30 pointer-events-none"
        >
          <div className="max-w-6xl mx-auto px-6 sm:px-12">
            <div className="-ml-1 sm:-ml-7 md:-ml-9 w-fit pointer-events-auto">
              <motion.button
                type="button"
                onClick={onScrollDown}
                aria-label="Scroll down"
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
                className="group p-1 cursor-pointer focus:outline-none opacity-75 hover:opacity-100 transition-opacity duration-300"
              >
                <svg
                  viewBox="0 0 24 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-8"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={gradientId}
                      x1="12"
                      y1="2"
                      x2="12"
                      y2="30"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop
                        offset="0%"
                        stopColor={isDark ? "#e8eaef" : "#0f172a"}
                        stopOpacity="0.12"
                      />
                      <stop
                        offset="55%"
                        stopColor={isDark ? "#fb7185" : "#e11d48"}
                        stopOpacity="0.7"
                      />
                      <stop
                        offset="100%"
                        stopColor={isDark ? "#f43f5e" : "#e11d48"}
                        stopOpacity="1"
                      />
                    </linearGradient>
                  </defs>

                  <path
                    d="M12 2V29"
                    stroke={`url(#${gradientId})`}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M6.5 23.5L12 29.5L17.5 23.5"
                    stroke={isDark ? "#f43f5e" : "#e11d48"}
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
