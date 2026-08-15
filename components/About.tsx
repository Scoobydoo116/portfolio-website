import Section from "@/components/Section";
import { highlights, profile } from "@/lib/data";

export default function About() {
  return (
    <Section id="about" eyebrow="01. About" title="Who I am">
      <div className="grid gap-10 sm:grid-cols-5">
        <p className="text-base leading-relaxed text-muted sm:col-span-3">
          {profile.summary} I&apos;m based in {profile.location} and always
          open to conversations about internships, new grad roles, and
          interesting engineering problems.
        </p>
        <ul className="space-y-3 sm:col-span-2">
          {highlights.map((item) => (
            <li key={item} className="flex gap-3 text-sm text-muted">
              <span className="mt-1 text-accent">▹</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
