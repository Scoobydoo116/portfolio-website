import Section from "@/components/Section";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <Section id="education" eyebrow="05. Education" title="Academic background">
      <div className="rounded-lg border border-surface-border bg-surface p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-lg font-semibold text-foreground">
            {education.degree}
          </h3>
          <span className="font-mono text-xs text-muted">
            {education.graduation}
          </span>
        </div>
        <p className="mt-1 text-sm text-accent">
          {education.school} — {education.location}
        </p>
        <p className="mt-1 text-sm text-muted">
          {education.minor} · {education.gpa}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {education.coursework.map((course) => (
            <span
              key={course}
              className="rounded-full border border-surface-border px-3 py-1 font-mono text-xs text-muted"
            >
              {course}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
