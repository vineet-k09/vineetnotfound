import React, { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ScrollIndicatorProps {
  onScrollDown?: () => void;
}

const SCROLL_HIDE_THRESHOLD = 0.05;

export const ScrollIndicator: React.FC<ScrollIndicatorProps> = ({
  onScrollDown,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();
  const gradientId = useId();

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
          className="fixed bottom-5 sm:bottom-7 inset-x-0 z-30 pointer-events-none flex justify-center"
        >
          <div className="pointer-events-auto">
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
              className="group p-1 cursor-pointer focus:outline-none opacity-85 hover:opacity-100 transition-opacity duration-300 drop-shadow-[0_1px_3px_rgba(23,18,46,0.35)]"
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
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.2" />
                    <stop offset="60%" stopColor="#FFFFFF" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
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
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
