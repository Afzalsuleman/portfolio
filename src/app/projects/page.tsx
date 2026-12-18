import Link from "next/link";
import { Section } from "@/components/Shell";
import { clientName, projects } from "@/data/projects";

export const metadata = { title: "Projects" };
export default function Page() {
  return (
    <Section n="01" title="Case studies">
      <div className="space-y-4">
        {projects.map((p, i) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} className="block rounded border border-line p-5 hover:border-accent">
            <p className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")} · {p.category} · {clientName(p)}</p>
            <p className="mt-1 text-lg font-medium">{p.title}</p>
            <p className="mt-2 text-sm text-muted">{p.summary}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}
