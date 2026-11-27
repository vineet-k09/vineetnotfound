import React, { useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Figma,
  Github,
} from "lucide-react";
import projectsData from "@data/projects.json";

type FilterKind = "All" | "Platform" | "CLI";

interface TerminalLine {
  prompt?: string;
  text: string;
  highlight?: string;
  accent?: "lime" | "pink";
}

interface VisualMeta {
  big: string;
  sub: string;
  flow?: string[];
  terminal?: TerminalLine[];
}

interface UnifiedProject {
  title: string;
  kind: "Platform" | "CLI";
  description: string;
  stack: string[];
  github?: string;
  figma?: string;
  live?: string;
  visual: VisualMeta;
}

const PROJECT_VISUALS: Record<string, VisualMeta> = {
  "iConnect 2.0": {
    big: "−35%",
    sub: "redundant Vertex AI calls",
    flow: ["Node gateway", "OAuth 2.0", "FastAPI agent", "Redis cache", "BigQuery"],
  },
  AirNotes: {
    big: "Hands to notes",
    sub: "live, in the browser or on desktop",
    flow: ["Webcam", "MediaPipe", "FastAPI", "WebSockets", "Web Audio"],
  },
  Endxiety: {
    big: "Anonymous",
    sub: "chat, mood tracking, journaling",
    flow: ["React", "Journal", "OpenAI API", "Mood insights"],
  },
  BiblioVerse: {
    big: "Hadoop + PySpark",
    sub: "behind the recommendations",
    flow: ["Hadoop", "PySpark", "MongoDB", "Next.js"],
  },
  "DB Notes": {
    big: "Notion, but mine",
    sub: "progress tracking with JSONB schemas",
    flow: ["Next.js", "Prisma", "PostgreSQL JSONB", "Calendar"],
  },
  "SAC Commenting": {
    big: "AI summaries",
    sub: "inside SAP dashboards",
    flow: ["SAC postMessage", "React widget", "Express API", "Vertex AI", "Puppeteer"],
  },
  "Saarthi AI": {
    big: "Voice + text",
    sub: "in many languages",
    flow: ["Voice or text", "ChatBase", "Scheme match"],
  },
  SkillMatrix: {
    big: "Role-based",
    sub: "courses with text, PDF and video",
    flow: ["React", "Django API", "MySQL"],
  },
  ViewBlk: {
    big: "~840KB",
    sub: "drive breakdown in under 2ms",
    terminal: [
      { prompt: "$", text: "viewblk" },
      { text: "nvme0n1  512G  ", highlight: "████████░░", accent: "lime" },
      { text: "sda      1.0T  ", highlight: "████░░░░░░", accent: "lime" },
      { text: "", highlight: "done in 1.8ms", accent: "pink" },
    ],
  },
  Readit: {
    big: "<200ms",
    sub: "cold boot",
    terminal: [
      { prompt: "$", text: "readit README.md" },
      { text: "▸ watching for changes" },
      { text: "▸ katex: equations rendered" },
      { text: "", highlight: "▸ ready", accent: "lime" },
    ],
  },
  "Gmail Desktop Widget": {
    big: "30–50MB",
    sub: "RAM, no browser startup",
    terminal: [
      { prompt: "$", text: "gmail-widget" },
      { text: "▸ cache: sqlite ok" },
      { text: "▸ inbox synced" },
      { text: "", highlight: "▸ idle, low memory", accent: "lime" },
    ],
  },
  "GitHub Repo Curator": {
    big: "Zero backend",
    sub: "privacy-first",
    terminal: [
      { prompt: "$", text: "repo-curator audit" },
      { text: "▸ repos scanned" },
      { text: "▸ missing README: flagged" },
      { text: "", highlight: "▸ bulk actions ready", accent: "lime" },
    ],
  },
};

interface ProjectCardProps {
  project: UnifiedProject;
  className?: string;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, className = "" }) => (
  <article className={`neo-card overflow-hidden flex flex-col ${className}`}>
    {/* Preview Visual Header (Theme-compatible, no pixel wipe animation) */}
    <div className="border-b-2 border-[var(--ink)] p-[1.2rem] min-h-[11rem] sm:min-h-[12rem] bg-[var(--vis-bg)] text-[var(--vis-ink)] flex flex-col justify-center">
      {project.visual.terminal ? (
        <div className="font-mono text-xs sm:text-[0.9rem] leading-[1.7] whitespace-pre-wrap overflow-x-auto text-[var(--vis-ink)]">
          {project.visual.terminal.map((line, idx) => (
            <div key={idx}>
              {line.prompt && (
                <span className="text-[var(--pink)] mr-2">{line.prompt}</span>
              )}
              <span>{line.text}</span>
              {line.highlight && (
                <span
                  className={
                    line.accent === "pink"
                      ? "text-[var(--pink)]"
                      : "text-[var(--lime)]"
                  }
                >
                  {line.highlight}
                </span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-y-2 gap-x-1.5 items-center">
          {(project.visual.flow ?? project.stack).map((node, idx) => (
            <React.Fragment key={node}>
              {idx > 0 && (
                <span aria-hidden="true" className="text-[var(--lime)] font-bold">
                  →
                </span>
              )}
              <span className="font-body font-semibold text-[0.85rem] sm:text-[0.9rem] bg-[var(--node-bg)] text-[var(--node-ink)] border-2 border-[var(--lime)] rounded-[10px] px-[0.75rem] sm:px-[0.8rem] py-[0.3rem] sm:py-[0.35rem]">
                {node}
              </span>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>

    {/* Preview Body */}
    <div className="p-[1.2rem_1.25rem_1.4rem] sm:p-[1.3rem_1.4rem_1.5rem] flex-1 flex flex-col">
      <div className="flex items-start justify-between gap-3 mb-[0.2rem]">
        <p className="font-display font-extrabold text-[clamp(1.55rem,4vw,2.4rem)] leading-none tracking-[-0.03em] text-[var(--pink)]">
          {project.visual.big}
        </p>

        {(project.github || project.figma || project.live) && (
          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                title="View on GitHub"
                aria-label={`${project.title} GitHub repository`}
                className="p-1.5 rounded-lg border border-[var(--rule)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#17122E] hover:border-[var(--ink)] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.figma && (
              <a
                href={project.figma}
                target="_blank"
                rel="noopener noreferrer"
                title="View Figma board"
                aria-label={`${project.title} Figma board`}
                className="p-1.5 rounded-lg border border-[var(--rule)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#17122E] hover:border-[var(--ink)] transition-colors"
              >
                <Figma className="w-4 h-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                title="Live preview"
                aria-label={`${project.title} live preview`}
                className="p-1.5 rounded-lg border border-[var(--rule)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#17122E] hover:border-[var(--ink)] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        )}
      </div>

      <p className="text-[var(--muted)] text-[0.9rem] mb-[0.9rem]">
        {project.visual.sub}
      </p>

      <h3 className="font-display font-extrabold text-[1.4rem] sm:text-[1.5rem] text-[var(--ink)] leading-tight mb-[0.4rem]">
        {project.title}
      </h3>

      <p className="text-[var(--ink)] text-[0.95rem] sm:text-base leading-[1.6] mb-4">
        {project.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-[0.4rem]">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="text-[0.8rem] sm:text-[0.82rem] font-semibold text-[var(--ink)] border-2 border-[var(--rule)] rounded-full px-[0.65rem] py-[0.05rem]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  </article>
);

export const ProjectsGrid: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const allProjects = useMemo<UnifiedProject[]>(() => {
    const platforms: UnifiedProject[] = projectsData.mainProjects.map((p) => ({
      title: p.title,
      kind: "Platform",
      description: p.description,
      stack: p.stack,
      github: p.github,
      figma: "figma" in p ? p.figma : undefined,
      live: "live" in p ? p.live : undefined,
      visual: PROJECT_VISUALS[p.title] ?? {
        big: "Platform",
        sub: p.stack.slice(0, 3).join(" · "),
        flow: p.stack.slice(0, 4),
      },
    }));

    const cliTools: UnifiedProject[] = projectsData.labProjects.map((p) => ({
      title: p.title,
      kind: "CLI",
      description: p.description,
      stack: p.stack,
      github: p.github,
      visual: PROJECT_VISUALS[p.title] ?? {
        big: "CLI tool",
        sub: p.stack.slice(0, 3).join(" · "),
        flow: p.stack.slice(0, 4),
      },
    }));

    return [...platforms, ...cliTools];
  }, []);

  const [filter, setFilter] = useState<FilterKind>("All");
  const [selectedTitle, setSelectedTitle] = useState<string>(
    allProjects[0]?.title ?? "",
  );
  const [mobileIndex, setMobileIndex] = useState(0);

  const visibleProjects = useMemo(
    () =>
      allProjects.filter((p) => (filter === "All" ? true : p.kind === filter)),
    [allProjects, filter],
  );

  const activeProject =
    visibleProjects.find((p) => p.title === selectedTitle) ??
    visibleProjects[0];

  const handleFilterChange = (nextFilter: FilterKind) => {
    setFilter(nextFilter);
    setMobileIndex(0);
    const nextList = allProjects.filter((p) =>
      nextFilter === "All" ? true : p.kind === nextFilter,
    );
    if (nextList[0]) {
      setSelectedTitle(nextList[0].title);
    }
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || visibleProjects.length === 0) return;
    const step = el.clientWidth;
    if (step <= 0) return;
    const nextIdx = Math.min(
      visibleProjects.length - 1,
      Math.max(0, Math.round(el.scrollLeft / step)),
    );
    setMobileIndex(nextIdx);
    if (visibleProjects[nextIdx]) {
      setSelectedTitle(visibleProjects[nextIdx].title);
    }
  };

  const scrollMobileTo = (index: number) => {
    const el = carouselRef.current;
    if (!el || visibleProjects.length === 0) return;
    const clamped = Math.min(visibleProjects.length - 1, Math.max(0, index));
    el.scrollTo({
      left: clamped * el.clientWidth,
      behavior: "smooth",
    });
    setMobileIndex(clamped);
    if (visibleProjects[clamped]) {
      setSelectedTitle(visibleProjects[clamped].title);
    }
  };

  const filterChips: { id: FilterKind; label: string; count: number }[] = [
    { id: "All", label: "All", count: allProjects.length },
    {
      id: "Platform",
      label: "Platforms",
      count: allProjects.filter((p) => p.kind === "Platform").length,
    },
    {
      id: "CLI",
      label: "CLI tools",
      count: allProjects.filter((p) => p.kind === "CLI").length,
    },
  ];

  const safeMobileIndex = Math.min(
    mobileIndex,
    Math.max(0, visibleProjects.length - 1),
  );

  return (
    <section
      id="projects"
      className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] py-[clamp(2.5rem,6vw,4.5rem)]"
    >
      <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[-0.035em] mb-[0.6rem] text-[var(--ink)]">
        Projects
      </h2>
      <p className="text-[var(--muted)] mb-[1.6rem] max-w-[36rem]">
        <span className="hidden md:inline">
          Pick one from the list. Each preview shows what it does and what it’s made of.
        </span>
        <span className="md:hidden">
          Swipe left or right to browse builds and see what they’re made of.
        </span>
      </p>

      {/* Category Filter Chips */}
      <div className="flex gap-2 flex-wrap mb-[1.4rem]">
        {filterChips.map((chip) => {
          const pressed = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => handleFilterChange(chip.id)}
              className={`font-body font-semibold text-[0.9rem] sm:text-[0.95rem] border-2 border-[var(--ink)] rounded-full px-[0.9rem] sm:px-[0.95rem] py-[0.3rem] cursor-pointer transition-colors ${
                pressed
                  ? "bg-[var(--ink)] text-[var(--bg)]"
                  : "bg-[var(--panel)] text-[var(--ink)] hover:bg-[var(--lime)] hover:text-[#17122E]"
              }`}
            >
              {chip.label} ({chip.count})
            </button>
          );
        })}
      </div>

      {/* Phone Swipe Carousel (< 768px) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          aria-label="Projects carousel"
          className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
        >
          {visibleProjects.map((project) => (
            <div key={project.title} className="w-full shrink-0 snap-center pr-2 pb-3">
              <ProjectCard project={project} className="h-full" />
            </div>
          ))}
        </div>

        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => scrollMobileTo(safeMobileIndex - 1)}
            disabled={safeMobileIndex === 0}
            aria-label="Previous project"
            className="p-2 rounded-full border-2 border-[var(--ink)] bg-[var(--panel)] text-[var(--ink)] shadow-[2px_2px_0_var(--ink)] disabled:opacity-35 disabled:shadow-none cursor-pointer disabled:cursor-default"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.25]" />
          </button>

          <div className="flex items-center gap-1.5">
            <span className="font-mono text-xs font-semibold text-[var(--muted)]">
              {safeMobileIndex + 1} / {visibleProjects.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollMobileTo(safeMobileIndex + 1)}
            disabled={safeMobileIndex >= visibleProjects.length - 1}
            aria-label="Next project"
            className="p-2 rounded-full border-2 border-[var(--ink)] bg-[var(--panel)] text-[var(--ink)] shadow-[2px_2px_0_var(--ink)] disabled:opacity-35 disabled:shadow-none cursor-pointer disabled:cursor-default"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.25]" />
          </button>
        </div>
      </div>

      {/* Tablet & Desktop Split List + Sticky Preview (>= 768px) */}
      <div className="hidden md:grid md:grid-cols-[0.8fr_1.2fr] gap-8 items-start">
        <ul className="list-none m-0 p-0">
          {visibleProjects.map((project) => {
            const isCurrent = activeProject?.title === project.title;
            return (
              <li key={project.title}>
                <button
                  type="button"
                  aria-current={isCurrent ? "true" : undefined}
                  onClick={() => setSelectedTitle(project.title)}
                  onMouseEnter={() => setSelectedTitle(project.title)}
                  className={`w-full flex justify-between items-center gap-3 text-left border-0 border-b-2 border-[var(--ink)] font-display font-bold text-[1.25rem] lg:text-[1.35rem] tracking-[-0.02em] py-[0.8rem] cursor-pointer transition-all ${
                    isCurrent
                      ? "bg-[var(--lime)] text-[#17122E] pl-3 pr-2"
                      : "bg-transparent text-[var(--ink)] px-[0.2rem] hover:bg-[var(--lime)] hover:text-[#17122E] hover:pl-3 hover:pr-2"
                  }`}
                >
                  <span>{project.title}</span>
                  <small
                    className={`font-body font-medium text-[0.8rem] tracking-normal shrink-0 ${
                      isCurrent ? "text-[#17122E]" : "text-[var(--muted)]"
                    }`}
                  >
                    {project.kind === "CLI" ? "CLI tool" : "Platform"}
                  </small>
                </button>
              </li>
            );
          })}
        </ul>

        {activeProject && (
          <div className="md:sticky md:top-24" aria-live="polite">
            <ProjectCard project={activeProject} />
          </div>
        )}
      </div>
    </section>
  );
};
