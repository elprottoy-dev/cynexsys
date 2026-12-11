import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { Backtest, Forecast, Screening, Traffic } from "@/components/project-demos/analysis";
import { Raid, Spatial } from "@/components/project-demos/interactive";
import { Access, Feeder, Soil, Voice } from "@/components/project-demos/simulations";
import { Education, Hospital, Ledger } from "@/components/project-demos/workflows";
import { demoRepository, projectDemos } from "@/lib/project-demos";
import { projects } from "@/lib/site";

const demos: Record<string, ComponentType> = {
  "medicore-suite": Hospital,
  "cashflow-cynex-rcm-dashboard": () => <Ledger revenue />,
  spendox: Ledger,
  "eduverse-portal": Education,
  "raid-or-run": Raid,
  arlearnhub: Spatial,
  "krishoker-shor": Soil,
  "aquasmart-feeder": Feeder,
  routeiq: Traffic,
  orbisvoice: Voice,
  "autotrade-ai": Backtest,
  climateiq: Forecast,
  mediscreen: Screening,
  visigate: Access,
};

export function generateStaticParams() {
  return Object.keys(demos).map(slug => ({ slug }));
}

export default async function ProjectDemo({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(entry => entry.slug === slug);
  const demo = projectDemos[slug];
  const Demo = demos[slug];
  if (!project || !demo || !Demo) notFound();

  return (
    <PageShell eyebrow="Interactive demo" title={project.title} description={demo.scope}>
      <GlassCard className="p-5 md:p-8"><Demo /></GlassCard>
      <nav aria-label="Project links" className="mt-6 flex flex-wrap gap-5 text-cyan-400">
        <Link href={`/projects/${slug}`}>Case study</Link>
        <a href={demoRepository}>Demo source on GitHub</a>
        {demo.source && <a href={`https://github.com/elprottoy-dev/${demo.source}`}>Original GitHub repository</a>}
      </nav>
    </PageShell>
  );
}
