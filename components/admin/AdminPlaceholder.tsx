import { OdinCard } from "@/components/odin/OdinCard";

export function AdminPlaceholder({ title, description }: { title: string; description: string }) {
  return (
    <OdinCard className="max-w-4xl">
      <p className="font-display text-4xl uppercase text-odin-white">{title}</p>
      <p className="mt-3 max-w-2xl text-odin-muted">{description}</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {["Form tối", "Table tối", "Realtime phase sau"].map((item) => (
          <div key={item} className="border border-odin-line bg-black/30 p-4 font-display text-xl uppercase text-odin-ember">
            {item}
          </div>
        ))}
      </div>
    </OdinCard>
  );
}
