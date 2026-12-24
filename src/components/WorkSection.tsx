import React from "react";

interface JobEntry {
  period: string;
  title: string;
  description: string;
}

const WORK_HISTORY: JobEntry[] = [
  {
    period: "Jul 2026 to now",
    title: "Data Analyst and Reporting Specialist, VOIS",
    description:
      "Full-time role running SQL dashboards and automated KPI reporting pipelines, cutting manual prep for more reliable reports.",
  },
  {
    period: "Jan to Jul 2026",
    title: "Data Analyst Intern, VOIS",
    description:
      "Automated ingestion for 400K+ monthly records (90% less manual work). Built a Cloud Run Node service with IAM and Vertex AI-to-BigQuery tracking.",
  },
  {
    period: "Oct to Dec 2025",
    title: "Full Stack Developer, Infosys Springboard",
    description:
      "An NGO and volunteer platform: REST APIs, reusable React components, and onboarding through task coordination.",
  },
];

export const WorkSection: React.FC = () => {
  return (
    <section
      id="work"
      className="max-w-[1120px] mx-auto px-[clamp(1.1rem,4vw,2.5rem)] py-[clamp(2.5rem,6vw,4.5rem)]"
    >
      <h2 className="font-display font-extrabold text-[clamp(2rem,5vw,3.4rem)] leading-none tracking-[-0.035em] mb-6 text-[var(--ink)]">
        Work
      </h2>

      <div>
        {WORK_HISTORY.map((job) => (
          <div
            key={job.title}
            className="grid grid-cols-1 md:grid-cols-[11rem_1fr] gap-1 md:gap-4 py-[1.1rem] border-b-2 border-[var(--ink)]"
          >
            <small className="text-[var(--muted)] font-medium text-[0.95rem]">
              {job.period}
            </small>
            <div>
              <b className="font-display font-bold text-[1.2rem] text-[var(--ink)]">
                {job.title}
              </b>
              <p className="mt-[0.2rem] text-[var(--muted)] max-w-[38rem] leading-[1.6]">
                {job.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
