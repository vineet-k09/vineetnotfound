import React from "react";

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] py-[clamp(2.5rem,6vw,4.5rem)]"
    >
      <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[-0.035em] mb-6 text-[var(--ink)]">
        About
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left Column: Description + "The short version" card below it */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 text-[var(--ink)] leading-[1.65] max-w-[34rem]">
            <p>
              I study Data Science at Acharya Institute of Technology, Bangalore (2022 to 2026). I
              started with CSS button animations and ended up shipping microservices.
            </p>
            <p>
              The plan: be a developer who can also read a dataset properly, then eventually{" "}
              <mark className="bg-[var(--lime)] text-[#17122E] px-[0.25em] rounded-[4px]">
                work at a game studio
              </mark>
              .
            </p>
            <p>
              Off the keyboard it’s novels, manga and music in any language. I also like explaining
              code to people, since it’s the fastest way to learn it.
            </p>
          </div>

          <div className="neo-card-sm p-[1.3rem_1.5rem] max-w-[34rem]">
            <h3 className="font-display font-extrabold text-[1.2rem] mb-[0.6rem] text-[var(--ink)]">
              The short version
            </h3>
            <ul className="m-0 pl-[1.1rem] text-[var(--muted)] space-y-1.5 list-disc">
              <li>B.Tech Data Science, 2026</li>
              <li>React, Next.js, Node, Django, FastAPI</li>
              <li>Rust, Python, SQL</li>
              <li>Hindi, English</li>
            </ul>
          </div>
        </div>

        {/* Right Column: Portrait framed to match 2.html neo-brutalist card style */}
        <div className="neo-card overflow-hidden p-2.5 max-w-md w-full mx-auto md:mx-0 md:ml-auto">
          <div className="relative rounded-[10px] overflow-hidden border-2 border-[var(--ink)] aspect-[4/4.5] bg-[#17122E]">
            <img
              src="/photos/hero.jpg"
              alt="Vineet Kushwaha"
              className="w-full h-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-500 scale-[1.03] hover:scale-100"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#17122E]/85 via-[#17122E]/35 to-transparent pointer-events-none" />
            <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
              <span className="font-display font-bold text-sm tracking-wider text-[#F1EEFF]">
                VINEET KUSHWAHA
              </span>
              <span className="font-mono text-[11px] bg-[var(--lime)] text-[#17122E] font-semibold px-2 py-0.5 rounded border border-[#17122E]">
                BLR, IN
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
