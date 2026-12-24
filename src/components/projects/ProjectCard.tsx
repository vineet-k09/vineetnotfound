import React, { useState } from "react";
import { ExternalLink, Figma, Github, RotateCcw } from "lucide-react";
import { DEMOS } from "./demos";
import { META } from "./meta";

export interface Project { title: string; description: string; stack: string[]; github?: string; figma?: string; live?: string }

export const ProjectCard: React.FC<{ project: Project; className?: string }> = ({ project, className = "" }) => {
  const meta = META[project.title];
  const Demo = DEMOS[project.title];
  const [run, setRun] = useState(0);
  const [how, setHow] = useState(false);
  const links = [["Code", project.github, Github], ["Live", project.live, ExternalLink], ["Figma", project.figma, Figma]] as const;
  return (
    <article className={`neo-card overflow-hidden flex flex-col ${className}`}>
      <div className="relative border-b-2 border-[var(--ink)] bg-[var(--vis-bg)] text-[var(--vis-ink)]">
        {Demo && <div key={run} className="h-[19rem] overflow-y-auto p-4 pr-10 flex flex-col gap-2"><Demo /></div>}
        <button aria-label="Reset demo" title="Reset demo" onClick={() => setRun(run + 1)} className="absolute top-3 right-3 cursor-pointer opacity-70 hover:opacity-100"><RotateCcw className="w-4 h-4" /></button>
      </div>
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <h3 className="font-display font-extrabold text-2xl text-[var(--ink)]">{project.title}</h3>
          {meta && <p className="text-sm text-[var(--muted)]"><b className="text-[var(--pink)]">{meta.big}</b> {meta.sub}</p>}
        </div>
        <p className="text-[0.95rem] leading-relaxed text-[var(--ink)]">{project.description}</p>
        {meta && (<>
          <div className="flex gap-4 text-sm font-bold">
            {["Highlights", "How it works"].map((t, i) => <button key={t} aria-pressed={how === !!i} onClick={() => setHow(!!i)} className={`cursor-pointer border-b-4 ${how === !!i ? "border-[var(--pink)]" : "border-transparent text-[var(--muted)]"}`}>{t}</button>)}
          </div>
          {how ? <ol className="flex flex-wrap items-center gap-1.5 text-sm">{meta.flow.map((n, i) => <li key={n} className="flex items-center gap-1.5">{i > 0 && <span aria-hidden="true">→</span>}<span className="border-2 border-[var(--ink)] rounded-lg px-2 py-0.5">{n}</span></li>)}</ol>
            : <ul className="list-disc pl-5 text-sm marker:text-[var(--pink)]">{meta.points.map((p) => <li key={p}>{p}</li>)}</ul>}
        </>)}
        <p className="mt-auto text-xs text-[var(--muted)]">{project.stack.join(", ")}</p>
        <div className="flex flex-wrap gap-2">
          {links.map(([label, url, Icon]) => url ? <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="neo-btn !py-1.5 !px-3 text-sm"><Icon className="w-4 h-4" />{label}</a> : null)}
          {!project.github && <span className="text-xs text-[var(--muted)]">No public source</span>}
        </div>
      </div>
    </article>
  );
};
