import { cn } from "@/lib/utils";

type OdinSectionTitleProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function OdinSectionTitle({ eyebrow, title, description, className }: OdinSectionTitleProps) {
  return (
    <div className={cn("mb-8 max-w-3xl", className)}>
      {eyebrow ? <p className="font-display text-xl uppercase tracking-normal text-odin-ember">{eyebrow}</p> : null}
      <h2 className="font-display text-5xl uppercase leading-none text-odin-white sm:text-7xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-odin-muted sm:text-lg">{description}</p> : null}
    </div>
  );
}
