import { Wrench } from "lucide-react";

export function AdminPlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="rounded-lg border border-ink/10 bg-white p-8 shadow-sm">
      <span className="grid size-12 place-items-center rounded-lg bg-pink-mist text-ruby-petals">
        <Wrench aria-hidden="true" size={22} />
      </span>
      <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-ruby-petals">
        Próximamente
      </p>
      <h2 className="mt-2 font-display text-3xl text-ink">{title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/60">
        {description}
      </p>
    </section>
  );
}
