import Link from "next/link";
import { Chip, Section } from "@/components/Shell";
import { ExperienceList } from "@/components/Experience";
import { achievements, education, heroChips, profile, skills } from "@/data/profile";
import { clientName, projects } from "@/data/projects";

export default function Home() {
  const [featured, ...more] = projects;
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-10 pt-20">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">01 · {profile.kicker}</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-6xl">{profile.name}</h1>
        <p className="mt-3 text-xl text-muted">{profile.role}</p>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">{profile.summary}</p>
        <div className="mt-8 flex gap-3">
          <Link href="/projects" className="rounded bg-accent px-4 py-2 text-sm font-medium text-black">Explore case studies</Link>
          <Link href="/resume" className="rounded border border-line px-4 py-2 text-sm">View résumé</Link>
        </div>
        <div className="mt-10">
          <p className="mb-3 font-mono text-xs text-muted">Tech I work with</p>
          <div className="flex flex-wrap gap-2">{heroChips.map((c) => <Chip key={c}>{c}</Chip>)}</div>
        </div>
      </section>

      <Section n="02" title="Featured work">
        <h3 className="text-xl font-medium">{featured.title}</h3>
        <p className="mt-1 font-mono text-xs text-muted">{featured.category} · {clientName(featured)}</p>
        <p className="mt-3 max-w-2xl text-muted">{featured.summary}</p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {featured.architecture.map((s) => (
            <li key={s.n} className="rounded border border-line p-4">
              <span className="font-mono text-xs text-accent">{s.n}</span>
              <p className="font-medium">{s.title}</p>
              <p className="text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <Link href={`/projects/${featured.slug}`} className="mt-6 inline-block text-sm text-accent">Read case study →</Link>
      </Section>

      <Section n="03" title="More work">
        <div className="grid gap-4 sm:grid-cols-2">
          {more.map((p, i) => (
            <Link key={p.slug} href={`/projects/${p.slug}`} className="rounded border border-line p-5 hover:border-accent">
              <p className="font-mono text-xs text-muted">{String(i + 2).padStart(2, "0")} · {p.category}</p>
              <p className="mt-1 font-medium">{p.title}</p>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section n="04" title="Experience"><ExperienceList /></Section>

      <Section n="05" title="Skills">
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group}>
              <p className="mb-2 font-mono text-xs text-muted">{g.group}</p>
              <div className="flex flex-wrap gap-2">{g.items.map((i) => <Chip key={i}>{i}</Chip>)}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section n="06" title="Achievements & education">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">
          {achievements.map((a) => <li key={a}>{a}</li>)}
        </ul>
        {education.map((e) => (
          <p key={e.school} className="mt-6 text-sm">{e.degree} — {e.school} <span className="text-muted">({e.start}–{e.end})</span></p>
        ))}
      </Section>

      <Section n="07" title="Contact">
        <p className="max-w-xl text-muted">Open to conversations about backend, distributed systems, and platform engineering.</p>
        <a href={`mailto:${profile.email}`} className="mt-4 inline-block text-accent">{profile.email}</a>
      </Section>
    </>
  );
}
