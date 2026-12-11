import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "UI/UX Gallery",
  description: "Explore 28 original interface concepts by Cynexsys IT across its projects and products.",
};

const studies = [
  ["SolarField", "Snowtech", "CliMa", "MediCore Suite"],
  ["SpendoX", "Deshojo Bazar", "EduVerse Portal", "CashFlow Cynex"],
  ["RouteIQ", "AutoTrade.AI", "ClimateIQ", "MediScreen"],
  ["VisiGate", "Krishoker Shor", "AquaSmart Feeder", "OrbisVoice"],
  ["ChainVote", "RAID or RUN", "ARLearnHub", "SYNAPSE"],
  ["OMNIA", "NEXGRID", "AUTOFORGE", "Cynexsys Assistant"],
  ["Cynexsys ERP", "Koposia", "Mejoss", "Research OS"],
];

export default function UiUxGallery() {
  return (
    <PageShell
      eyebrow="Portfolio"
      title="UI/UX Gallery"
      description="Interface concepts by Cynexsys IT, from mobile apps and storefronts to operational dashboards. Screens show illustrative data."
    >
      <div className="mx-auto grid max-w-6xl gap-8">
        {studies.map((names, index) => {
          const caption = names.join(" · ");
          const src = `/ui-ux/study-${index + 1}.webp`;
          return (
            <figure key={src} className="overflow-hidden rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)]">
              <a href={src} aria-label={`View full-size concepts for ${names.join(", ")}`} className="relative block aspect-[16/9]">
                <Image src={src} alt={`UI/UX banner concepts for ${names.join(", ")}`} fill sizes="(min-width: 1280px) 1152px, 95vw" className="object-contain" />
              </a>
              <figcaption className="px-5 py-4 text-[color:var(--muted)]">{caption}</figcaption>
            </figure>
          );
        })}
      </div>
    </PageShell>
  );
}
