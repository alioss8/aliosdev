import { skillCategories, skills } from "@/data/skills";
import { SkillBadge } from "@/components/ui/SkillBadge";

export function SkillsGrid() {
  return (
    <div className="flex flex-col gap-6">
      {skillCategories.map((category) => (
        <div key={category} className="flex flex-col gap-3">
          <h3 className="text-sm font-medium text-foreground/60">
            {category}
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills
              .filter((skill) => skill.category === category)
              .map((skill) => (
                <SkillBadge key={skill.name} name={skill.name} />
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}
