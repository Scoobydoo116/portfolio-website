import Section from "@/components/Section";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <Section id="contact" eyebrow="06. Contact" title="Get in touch">
      <div className="max-w-2xl">
        <p className="text-base leading-relaxed text-muted">
          I&apos;m currently looking for internship and new grad software
          engineering opportunities. Whether you have a question or just want
          to connect, my inbox is always open.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-md border border-accent px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
          >
            Say Hello
          </a>
          <a
            href={profile.resumeUrl}
            className="rounded-md border border-surface-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Download Resume
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-surface-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border border-surface-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}
