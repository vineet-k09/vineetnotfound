import React from "react";
import { Heart } from "lucide-react";
import profileData from "@data/profile.json";

export const Footer: React.FC = () => {
  return (
    <footer
      id="contact"
      className="border-t-2 border-[var(--ink)] pt-[clamp(3rem,6vw,3.75rem)] pb-2.5"
    >
      <div className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)]">
        <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[-0.035em] mb-[0.6rem] text-[var(--ink)]">
          Say hello
        </h2>
        <p className="text-[var(--muted)] mb-[1.6rem] max-w-[36rem]">
          Open to developer and data roles.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={profileData.developer.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn neo-btn-primary"
          >
            GitHub
          </a>
          <a
            href={profileData.developer.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="neo-btn"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profileData.developer.social.email}`}
            className="neo-btn"
          >
            Mail
          </a>
        </div>

        <div className="mt-12 flex justify-center">
          <span className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full border-2 border-[var(--ink)] bg-[var(--panel)] shadow-[3px_3px_0_var(--ink)] font-display font-extrabold text-sm sm:text-base tracking-tight text-[var(--ink)] select-none transition-transform duration-150 hover:-translate-y-0.5">
            <span className="font-mono font-extrabold text-[var(--blue)]">
              &#123;&#125;
            </span>
            <span>with</span>
            <Heart
              className="w-4 h-4 sm:w-[18px] sm:h-[18px] fill-[var(--pink)] text-[var(--ink)] stroke-[2.25] heart-beat transition-transform duration-200 group-hover:scale-125"
              aria-label="love"
            />
          </span>
        </div>
      </div>
    </footer>
  );
};
