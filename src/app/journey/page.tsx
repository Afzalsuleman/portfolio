import { Section } from "@/components/Shell";
import { journey } from "@/data/profile";

export const metadata = { title: "Journey" };
export default function Page() {
  return (
    <Section n="01" title="Journey">
      <ol className="space-y-8 border-l border-line pl-6">
        {journey.map((j) => (
          <li key={j.title} className="relative">
            <span className="absolute -left-[1.85rem] top-1.5 h-2 w-2 rounded-full bg-accent" />
            <p className="font-mono text-xs text-accent">{j.year}</p>
            <p className="font-medium">{j.title}</p>
            <p className="text-sm text-muted">{j.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
