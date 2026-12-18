import { ExperienceList } from "@/components/Experience";
import { Section } from "@/components/Shell";
import { achievements, education, profile, skills } from "@/data/profile";

export const metadata = { title: "Résumé" };
export default function Page() {
  return (
    <>
      <Section n="01" title="Résumé">
        <p className="max-w-2xl text-muted">{profile.summary}</p>
        <p className="mt-4 font-mono text-xs text-muted">{profile.email} · {profile.phone}</p>
      </Section>
      <Section n="02" title="Experience"><ExperienceList /></Section>
      <Section n="03" title="Skills">
        <ul className="space-y-2 text-sm">
          {skills.map((g) => <li key={g.group}><span className="text-muted">{g.group}:</span> {g.items.join(", ")}</li>)}
        </ul>
      </Section>
      <Section n="04" title="Achievements & education">
        <ul className="list-disc space-y-2 pl-5 text-sm text-muted">{achievements.map((a) => <li key={a}>{a}</li>)}</ul>
        {education.map((e) => <p key={e.school} className="mt-4 text-sm">{e.degree} — {e.school} ({e.start}–{e.end})</p>)}
      </Section>
    </>
  );
}
