import { Braces, Layers, Settings } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/data/config";
import SectionHeading from "./SectionHeading";

const categoryIcons: Record<SkillCategory["title"], typeof Braces> = {
  Languages: Braces,
  Frameworks: Layers,
  Tools: Settings,
};

export default function Skills() {
  return (
    <section id="skills" className="container-mono py-24 md:py-32 overflow-x-clip">
      <SectionHeading eyebrow="Toolbox" title="Skills & tools" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map(({ title, items }, index) => {
          const HeaderIcon = categoryIcons[title];
          const directionClass =
            index === 0 ? "reveal-left" : index === 1 ? "reveal" : "reveal-right";
          return (
            <div
              key={title}
              style={{ transitionDelay: `${index * 110}ms` }}
              className={`${directionClass} group rounded-2xl border border-pink-500/25 bg-card/85 backdrop-blur-sm p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/60 hover:shadow-[0_10px_30px_-12px_rgba(236,72,153,0.3)]`}
            >
              <div className="flex items-center gap-2.5 mb-6 pb-3 border-b border-pink-500/20">
                <HeaderIcon className="h-5 w-5 text-pink-500 dark:text-pink-400" />
                <h3 className="font-display text-lg font-semibold bg-gradient-to-r from-pink-500 via-rose-400 to-fuchsia-500 bg-clip-text text-transparent">
                  {title}
                </h3>
              </div>

              <ul className="space-y-4">
                {items.map(({ name, Icon, color }) => (
                  <li key={name} className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 border border-border/70">
                      <Icon
                        className="h-5 w-5"
                        style={{ color: color === "currentColor" ? undefined : color }}
                      />
                    </span>
                    <span className="text-sm font-medium text-foreground">{name}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
