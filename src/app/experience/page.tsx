import { ExperienceList } from "@/components/Experience";
import { Section } from "@/components/Shell";

export const metadata = { title: "Experience" };
export default function Page() {
  return <Section n="01" title="Experience"><ExperienceList /></Section>;
}
