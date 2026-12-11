"use client";

import Image from "next/image";
import { PortfolioBanner, portfolioBannerFrame, portfolioCardClass } from "@/components/portfolio-banner";
import Link from "next/link";
import type { PortfolioProject } from "@/lib/site";
import { demoRepository, projectDemos, projectWorkspaces } from "@/lib/project-demos";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/animated";
import { GlassCard, Pill } from "@/components/ui";

const filters = ["All", "AI & Data", "Web & Platforms", "IoT & Hardware", "Immersive & Blockchain"] as const;

export default function ProjectsShowcase({ items }: { items: PortfolioProject[] }) {
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const filtered = useMemo(() => {
    if (active === "All") return items;
    return items.filter((item) => item.category === active);
  }, [active, items]);

  return (
    <section>
      <Reveal>
        <div className="flex flex-wrap items-center gap-3">
          {filters.map((filter) => {
            const activeState = active === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeState
                    ? "border-cyan-300 bg-cyan-300 text-slate-950 shadow-[0_16px_40px_rgba(var(--accent-glow),0.18)]"
                    : "border-[color:var(--line)] bg-[color:var(--panel)] text-[color:var(--text)] hover:border-cyan-300/35 hover:bg-white/[0.06]"
                }`}
                aria-pressed={activeState}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((item, index) => (
          <Reveal key={item.slug} delay={index * 0.04}>
            <GlassCard className={portfolioCardClass}>
              {item.artwork ? (
                <div className={`${portfolioBannerFrame} relative`} style={{ backgroundColor: "#053125" }}>
                  <div className="absolute inset-x-5 inset-y-2 sm:inset-x-8 md:inset-y-3">
                    <Image
                      src={item.artwork.src}
                      alt={item.artwork.alt}
                      fill
                      sizes="(min-width: 1280px) 530px, (min-width: 768px) 45vw, 90vw"
                      className="object-contain"
                    />
                  </div>
                </div>
              ) : <PortfolioBanner slug={item.slug} title={item.title} />}
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">{item.category}</div>
                  <Link
                    href={{ pathname: "/contact", query: { project: item.slug } }}
                    className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-300 hover:underline"
                  >
                    Let’s discuss this project
                  </Link>
                </div>
                <h2 className="mt-3 text-2xl font-black leading-tight">{item.title}</h2>

                <p className="mt-5 flex-1 leading-8 text-[color:var(--muted)]">{item.summary}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <Pill key={tech}>{tech}</Pill>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-cyan-300">What it solves</div>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{item.challenge}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-4">
                  {projectWorkspaces[item.slug] && <Link href={`/projects/${item.slug}/workspace`} className="font-semibold text-cyan-300">{projectWorkspaces[item.slug]}</Link>}
                  {projectDemos[item.slug] && <>
                    <Link href={`/projects/${item.slug}/demo`} className="font-semibold text-cyan-300">Live demo</Link>
                    <a href={demoRepository} className="text-cyan-300">GitHub</a>
                  </>}
                  <Link href={`/projects/${item.slug}`} className="inline-flex items-center gap-2 text-cyan-300 transition hover:text-cyan-200">
                    See details about {item.title}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
