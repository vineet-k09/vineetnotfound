import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import profileData from "@data/profile.json";
import { PixelMascot } from "./PixelMascot";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const TARGET_URL = "vineetnotfound.vercel.app";

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const shouldReduceMotion = useReducedMotion();
  const [typedUrl, setTypedUrl] = useState(shouldReduceMotion ? TARGET_URL : "");
  const [phase, setPhase] = useState<"searching" | "retry" | "found">(
    shouldReduceMotion ? "found" : "searching",
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      return;
    }

    let index = 0;
    let typeTimer: ReturnType<typeof setTimeout> | undefined;
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let foundTimer: ReturnType<typeof setTimeout> | undefined;

    const typeNext = () => {
      index += 1;
      setTypedUrl(TARGET_URL.slice(0, index));
      if (index < TARGET_URL.length) {
        typeTimer = setTimeout(typeNext, 45);
      } else {
        retryTimer = setTimeout(() => setPhase("retry"), 500);
        foundTimer = setTimeout(() => setPhase("found"), 1600);
      }
    };

    typeTimer = setTimeout(typeNext, 45);

    return () => {
      if (typeTimer) clearTimeout(typeTimer);
      if (retryTimer) clearTimeout(retryTimer);
      if (foundTimer) clearTimeout(foundTimer);
    };
  }, [shouldReduceMotion]);

  const suggestions = [
    {
      id: "projects",
      title: "Projects",
      desc: "12 builds, from AI apps to a Rust CLI",
    },
    {
      id: "work",
      title: "Work",
      desc: "Data analyst at VOIS, developer at Infosys Springboard",
    },
    {
      id: "about",
      title: "About",
      desc: "Manga, music, and a plan to make games",
    },
  ];

  const displayUrl = shouldReduceMotion ? TARGET_URL : typedUrl;
  const displayPhase = shouldReduceMotion ? "found" : phase;

  return (
    <section
      id="overview"
      className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] pt-[clamp(2rem,5vw,4rem)] pb-[clamp(2.5rem,6vw,4.5rem)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-[clamp(2rem,5vw,4rem)] items-center">
        {/* Left Column: Sticker, Hero Display Title, Intro, Buttons */}
        <div>
          {/* <span className="inline-block font-body font-semibold text-[0.85rem] bg-[var(--lime)] text-[#17122E] border-2 border-[var(--ink)] rounded-[8px] px-2.5 py-0.5 -rotate-3 mb-5">
            open to work
          </span> */}

          <h1 className="font-display font-extrabold text-[clamp(2.75rem,10vw,6.8rem)] leading-[0.88] tracking-[-0.045em] text-[var(--ink)] mb-5 sm:mb-6">
            <span className="block">Vineet</span>
            <span className="block">Kushwaha</span>
          </h1>

          <p className="text-[1.08rem] sm:text-[1.25rem] leading-[1.6] max-w-[30rem] mb-6 sm:mb-7 text-[var(--muted)]">
            Full-stack dev who’s{" "}
            <strong className="font-semibold text-[var(--ink)]">good with data</strong>. I make
            apps that use AI properly, plus a few Linux tools that start before you finish blinking.
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("projects")}
              className="neo-btn neo-btn-primary cursor-pointer"
            >
              See the projects
            </button>
            <a
              href={profileData.developer.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Right Column: Mac-like 404 Terminal Window + Pixel Mascot */}
        <div className="relative mt-14 lg:mt-4">
          <PixelMascot />

          <div className="neo-card relative z-20 overflow-hidden" aria-live="polite">
            <div className="flex items-center gap-[0.45rem] px-[0.9rem] py-[0.6rem] border-b-2 border-[var(--ink)]">
              <i className="block w-[11px] h-[11px] rounded-full border-2 border-[var(--ink)] bg-[var(--pink)]" />
              <i className="block w-[11px] h-[11px] rounded-full border-2 border-[var(--ink)]" />
              <i className="block w-[11px] h-[11px] rounded-full border-2 border-[var(--ink)]" />
              <div className="flex-1 ml-2 font-mono font-medium text-[0.8rem] border border-[var(--rule)] rounded-[6px] px-2.5 py-[0.15rem] whitespace-nowrap overflow-hidden text-ellipsis min-h-[1.7rem] text-[var(--ink)]">
                <span className="terminal-caret">{displayUrl}</span>
              </div>
            </div>

            <div className="p-6 min-h-[14.5rem]">
              <p
                className={`font-display font-extrabold text-[3.5rem] sm:text-[4rem] leading-none tracking-[-0.04em] mb-[0.3rem] ${
                  displayPhase === "found" ? "text-[var(--pink)]" : "text-[var(--ink)]"
                }`}
              >
                {displayPhase === "found" ? "Found." : "404"}
              </p>

              <p className="mb-4 text-[var(--muted)]">
                {displayPhase === "searching" && "Searching for a developer named Vineet…"}
                {displayPhase === "retry" && "Not found. Looking again…"}
                {displayPhase === "found" && "No match for “vineetnotfound”. Did you mean:"}
              </p>

              {displayPhase === "found" && (
                <ul className="list-none m-0 p-0 grid gap-[0.4rem]">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        className="w-full text-left block px-[0.8rem] py-[0.5rem] border-2 border-[var(--rule)] rounded-[10px] font-semibold text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#17122E] hover:border-[var(--ink)] transition-colors cursor-pointer group"
                      >
                        <span>{item.title}</span>
                        <small className="block font-normal text-[var(--muted)] group-hover:text-[#17122E]">
                          {item.desc}
                        </small>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
