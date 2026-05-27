import type { LucideIcon } from "lucide-react";

type SkillCardProps = {
  skill: {
    title: string;
    icon: LucideIcon;
    items: string[];
  };
};

export function SkillCard({ skill }: SkillCardProps) {
  const Icon = skill.icon;

  return (
    <article className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-white">
        <Icon size={22} />
      </div>

      <h3 className="mt-5 text-xl font-black text-zinc-950">{skill.title}</h3>

      <div className="mt-4 flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700"
          >
            {item}
          </span>
        ))}
      </div>
    </article>
  );
}
