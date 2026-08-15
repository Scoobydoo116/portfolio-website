import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-surface-border py-8">
      <div className="mx-auto max-w-5xl px-6 text-center font-mono text-xs text-muted">
        <p>
          Built by {profile.name} · {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
