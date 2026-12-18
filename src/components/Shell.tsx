import Link from "next/link";
import { profile } from "@/data/profile";

const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/journey", label: "Journey" },
  { href: "/resume", label: "Resume" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm tracking-tight">
          {profile.name} <span className="text-muted">/ Field Notes</span>
        </Link>
        <nav className="flex gap-5 text-sm text-muted">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="hover:text-fg">{n.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto max-w-4xl border-t border-line px-6 py-10 text-sm text-muted">
      <div className="flex justify-between">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top" className="hover:text-fg">Back to top ↑</a>
      </div>
    </footer>
  );
}

export function Section({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <div className="mb-8 flex items-baseline gap-4 border-b border-dashed border-line pb-3">
        <span className="font-mono text-xs text-accent">{n}</span>
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function Chip({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">{children}</span>;
}
