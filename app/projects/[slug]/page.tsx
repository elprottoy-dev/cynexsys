import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClimaCredits } from "@/components/clima-credits";
import { demoRepository, projectDemos, projectWorkspaces } from "@/lib/project-demos";
import { Download, Smartphone } from "lucide-react";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { GlassCard, Pill } from "@/components/ui";
import { Reveal } from "@/components/animated";
import { projects } from "@/lib/site";

export async function generateStaticParams() {
  return projects.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = projects.find((entry) => entry.slug === slug);
  if (!item) return { title: "Project" };
  return {
    title: item.title,
    description: item.summary,
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = projects.find((entry) => entry.slug === slug);
  if (!item) notFound();

  const demo = projectDemos[slug];

  return (
    <PageShell eyebrow="Case study" title={item.title} description={item.summary}>
      {item.artwork && (
        <Image {...item.artwork} sizes="(min-width: 1280px) 1150px, 90vw" className="mb-6 h-auto w-full rounded-2xl" />
      )}
      {slug === "clima" && (
        <GlassCard className="mb-6 p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-5">
            <div className="rounded-2xl bg-emerald-400/10 p-4 text-emerald-300"><Smartphone size={36} aria-hidden="true" /></div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold">CliMa for Android</h2>
              <p className="mt-2 text-sm text-[color:var(--muted)]">Version 18 · APK · 3.1 MB</p>
            </div>
            <a href="https://raw.githubusercontent.com/elprottoy-dev/Clima/93792a622ecdd9bf2ae216513d18faabc1765b7c/public/downloads/CliMa-v18-signed.apk" className="inline-flex items-center gap-2 rounded-xl bg-emerald-300 px-5 py-3 font-semibold text-slate-950"><Download size={20} aria-hidden="true" /> Download APK</a>
          </div>
          <ClimaCredits />
        </GlassCard>
      )}
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <GlassCard className="p-8 md:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={{ pathname: "/contact", query: { project: item.slug } }}
                className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-xs font-semibold text-cyan-300 hover:underline"
              >
                Let’s discuss this project
              </Link>
              <Pill>{item.category}</Pill>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
                <div className="text-sm uppercase tracking-[0.24em] text-cyan-300">What it solves</div>
                <p className="mt-4 leading-8 text-[color:var(--muted)]">{item.challenge}</p>
              </div>
              <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
                <div className="text-sm uppercase tracking-[0.24em] text-cyan-300">Delivery focus</div>
                <p className="mt-4 leading-8 text-[color:var(--muted)]">{item.role}</p>
              </div>
            </div>

            <div className="mt-6 rounded-3xl border border-[color:var(--line)] bg-[linear-gradient(180deg,rgba(var(--surface-glow),0.06),rgba(var(--surface-glow),0.03))] p-6 md:p-8">
              <div className="text-sm uppercase tracking-[0.24em] text-cyan-300">Solution overview</div>
              <p className="mt-4 max-w-4xl leading-8 text-[color:var(--muted)]">{item.solution}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {item.stack.map((tech) => <Pill key={tech}>{tech}</Pill>)}
              </div>
            </div>
          </GlassCard>
        </Reveal>

        <Reveal delay={0.05}>
          <GlassCard className="p-8 md:p-10">
            <div className="text-sm uppercase tracking-[0.24em] text-cyan-300">Project Snapshot</div>
            <div className="mt-6 grid gap-4">
              {item.outcomes.map((outcome) => (
                <div key={outcome} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4 text-[color:var(--muted)]">
                  {outcome}
                </div>
              ))}
            </div>

            {projectWorkspaces[slug] && <Link className="mt-6 inline-block font-semibold text-cyan-300" href={`/projects/${slug}/workspace`}>{projectWorkspaces[slug]}</Link>}
            {demo && <div className="mt-6 grid gap-3 rounded-2xl border border-cyan-300/25 p-5">
              <p>{demo.scope}</p>
              <div className="flex flex-wrap gap-4 text-cyan-300">
                <Link href={`/projects/${slug}/demo`} className="font-semibold">Open live demo</Link>
                <a href={demoRepository}>Demo source on GitHub</a>
                {demo.source && <a href={`https://github.com/elprottoy-dev/${demo.source}`}>Original GitHub repository</a>}
              </div>
            </div>}
            {slug === "clima" && <a className="mt-6 inline-block text-cyan-300" href="https://github.com/elprottoy-dev/Clima">CliMa source on GitHub</a>}
          </GlassCard>
        </Reveal>
      </div>
    </PageShell>
  );
}
