import React, { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectCard, type Project } from "./projects/ProjectCard";
import { META, type Kind } from "./projects/meta";
import projectsData from "@data/projects.json";

type FilterKind = "All" | Kind;
const KIND_LABEL: Record<Kind, string> = { Platform: "Platform", Desktop: "Desktop app", CLI: "CLI tool" };

export const ProjectsGrid: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const allProjects = useMemo(() => {
    const all: Project[] = [...projectsData.mainProjects, ...projectsData.labProjects];
    const order = Object.keys(META);
    return all
      .map((p) => ({ ...p, kind: META[p.title]?.kind ?? ("Platform" as Kind) }))
      .sort((x, y) => order.indexOf(x.title) - order.indexOf(y.title));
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
    ...(["Platform", "Desktop", "CLI"] as const).map((id) => ({
      id,
      label: { Platform: "Platforms", Desktop: "Desktop apps", CLI: "CLI tools" }[id],
      count: allProjects.filter((p) => p.kind === id).length,
    })),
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
          Pick one from the list. Every preview is playable, so try it.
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
                  onMouseEnter={() => {
                    hoverTimer.current = window.setTimeout(() => setSelectedTitle(project.title), 180);
                  }}
                  onMouseLeave={() => window.clearTimeout(hoverTimer.current)}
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
                    {KIND_LABEL[project.kind]}
                  </small>
                </button>
              </li>
            );
          })}
        </ul>

        {activeProject && (
          <div className="md:sticky md:top-24" aria-live="polite">
            <ProjectCard key={activeProject.title} project={activeProject} />
          </div>
        )}
      </div>
    </section>
  );
};
