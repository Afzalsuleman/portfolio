import { notFound } from "next/navigation";
import { Chip, Section } from "@/components/Shell";
import { clientName, getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const List = ({ items }: { items: string[] }) => (
    <ul className="list-disc space-y-2 pl-5 text-muted">{items.map((i) => <li key={i}>{i}</li>)}</ul>
  );
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-4 pt-16">
        <p className="font-mono text-xs text-accent">{p.category} · {clientName(p)}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{p.title}</h1>
        <p className="mt-4 max-w-2xl text-muted">{p.summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
      </section>
      <Section n="01" title="Context"><p className="text-muted">{p.context}</p></Section>
      <Section n="02" title="Problem"><List items={p.problem} /></Section>
      <Section n="03" title="Architecture">
        <ol className="grid gap-3 sm:grid-cols-2">
          {p.architecture.map((s) => (
            <li key={s.n} className="rounded border border-line p-4">
              <span className="font-mono text-xs text-accent">{s.n}</span>
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section n="04" title="Implementation"><List items={p.implementation} /></Section>
      <Section n="05" title="Results"><List items={p.results} /></Section>
      <Section n="06" title="Lessons"><List items={p.lessons} /></Section>
    </>
  );
}
