import Link from "next/link";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex min-h-[85vh] max-w-5xl scroll-mt-24 flex-col justify-center px-6 py-20"
    >
      <p className="font-mono text-sm text-accent">Hi, my name is</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
        {profile.name}
      </h1>
      <h2 className="mt-2 text-2xl font-semibold text-muted sm:text-4xl">
        {profile.title}
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        {profile.summary}
      </p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link
          href="#projects"
          className="rounded-md border border-accent px-5 py-3 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
        >
          View Projects
        </Link>
        <Link
          href="#contact"
          className="rounded-md border border-surface-border px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
        >
          Get In Touch
        </Link>
      </div>
    </section>
  );
}
