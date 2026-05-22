import { SectionHeader } from "@/components/layout/deck-shell";

export interface CapabilityPillar {
  label: string;
  title: string;
  text: string;
}

interface PhaseCapabilityBandProps {
  id?: string;
  eyebrow: string;
  title: string;
  titleEm: string;
  summary: string;
  pillars: CapabilityPillar[];
}

export function PhaseCapabilityBand({
  id,
  eyebrow,
  title,
  titleEm,
  summary,
  pillars,
}: PhaseCapabilityBandProps) {
  return (
    <section id={id} className="deck-section">
      <SectionHeader eyebrow={eyebrow} title={title} titleEm={titleEm} lede={summary} />
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {pillars.map((p) => (
          <article key={p.title} className="card-surface p-7">
            <div className="eyebrow-label text-rp-gold/80">{p.label}</div>
            <h3 className="mt-4 font-display text-xl font-bold text-rp-gold-bright">{p.title}</h3>
            <p className="mt-3 text-sm leading-[1.85] text-rp-silver">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
