import Section from "@/components/Section";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="04. Projects" title="Things I've built">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <a
            key={project.name}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col rounded-lg border border-surface-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <p className="font-mono text-xs text-muted">{project.subtitle}</p>
            <h3 className="mt-1 text-lg font-semibold text-foreground group-hover:text-accent">
              {project.name}
            </h3>
            <ul className="mt-4 space-y-2">
              {project.bullets.map((bullet, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-1 shrink-0 text-accent">▹</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-surface-border px-2.5 py-1 font-mono text-[11px] text-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
