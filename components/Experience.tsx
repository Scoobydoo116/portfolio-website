import Section from "@/components/Section";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="03. Experience" title="Where I've worked">
      <div className="space-y-8">
        {experience.map((job) => (
          <div
            key={job.company}
            className="rounded-lg border border-surface-border bg-surface p-6"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                {job.role}{" "}
                <span className="text-accent">@ {job.company}</span>
              </h3>
              <span className="font-mono text-xs text-muted">
                {job.location} · {job.dates}
              </span>
            </div>
            <ul className="mt-4 space-y-2">
              {job.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted">
                  <span className="mt-1 shrink-0 text-accent">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
