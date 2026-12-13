import { skillCategories } from "@/content/skills";
import { icons } from "@/lib/icons";
import SectionHeader from "../ui/SectionHeader";
import SkillsOrbit, { type CategoryView } from "./SkillsOrbit";

export default function Skills() {
  // Resolve icon path data on the server so the client bundle carries only the icons it shows.
  const categories: CategoryView[] = skillCategories.map((c) => ({
    id: c.id,
    label: c.label,
    blurb: c.blurb,
    skills: c.skills.map((s) => ({ name: s.name, used: s.used, icon: icons[s.icon] })),
  }));

  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
      <SectionHeader
        index="05"
        eyebrow="Skills"
        id="skills-title"
        title="Tools, and where I actually used them."
        intro="Pick a category, then hover over or tap a tool to see the work behind it."
      />
      <div className="reveal md:ml-[9rem]">
        <SkillsOrbit categories={categories} />
      </div>
    </section>
  );
}
