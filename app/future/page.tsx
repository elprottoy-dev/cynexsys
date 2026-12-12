import type { Metadata } from "next";
import Link from "next/link";
import { Container, GlassCard, SectionHeading } from "@/components/ui";
import { futureModules } from "@/lib/site";
import { briefings } from "./briefings";

const linkStyle = "font-semibold text-[color:var(--text)] underline decoration-cyan-500 underline-offset-4 hover:decoration-2";

export const metadata: Metadata = {
  title: "Future",
  description: "Source-backed Cynexsys IT briefings on climate health, rooftop solar, offline fieldwork, Earth observation, AI governance, and accessibility.",
};

export default function FuturePage() {
  return (
    <>
      <header className="border-b border-[color:var(--line)] py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Future"
            title="What we’re exploring next"
            text="Research briefings on climate, energy, and digital services, with practical ideas Cynexsys IT could test in Bangladesh."
          />
          <a href="#roadmap" className={`${linkStyle} mt-5 inline-block`}>Jump to the Cynexsys roadmap</a>
        </Container>
      </header>

      <section aria-labelledby="briefings-heading" className="py-14 md:py-20">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 id="briefings-heading" className="text-3xl font-black">Research briefings</h2>
            <p className="text-sm text-[color:var(--muted)]">
              Sources reviewed <time dateTime="2026-12-12">12 December 2026</time>
            </p>
          </div>

          <nav aria-label="Briefing topics" className="mt-6 flex flex-wrap gap-3">
            {briefings.map(({ id, topic }) => (
              <a key={id} href={`#${id}`} className={`${linkStyle} rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-2 text-sm`}>
                {topic}
              </a>
            ))}
          </nav>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {briefings.map(({ id, topic, title, evidence, direction, sources }) => (
              <article key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-36">
                <GlassCard className="h-full [&>div:last-child]:h-full">
                  <div className="flex h-full flex-col p-6 md:p-8">
                    <p className="text-sm font-semibold text-[color:var(--muted)]">{topic}</p>
                    <h3 id={`${id}-title`} className="mt-2 text-2xl font-bold leading-tight">{title}</h3>
                    <p className="mt-4 leading-7 text-[color:var(--muted)]">{evidence}</p>
                    <h4 className="mt-5 font-semibold">What Cynexsys could test</h4>
                    <p className="mt-1 flex-1 leading-7 text-[color:var(--muted)]">{direction}</p>
                    <ul aria-label="Original sources" className="mt-6 space-y-2 border-t border-[color:var(--line)] pt-4 text-sm">
                      {sources.map(({ label, url }) => (
                        <li key={url}><a href={url} className={linkStyle}>{label}</a></li>
                      ))}
                    </ul>
                  </div>
                </GlassCard>
              </article>
            ))}
          </div>

          <p className="mt-10 text-[color:var(--muted)]">
            Explore more reports and datasets in the <Link href="/research" className={linkStyle}>Cynexsys Research Library</Link>.
          </p>
        </Container>
      </section>

      <section id="roadmap" aria-labelledby="roadmap-heading" className="scroll-mt-36 border-t border-[color:var(--line)] py-14 md:py-20">
        <Container>
          <h2 id="roadmap-heading" className="text-3xl font-black">Cynexsys roadmap</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[color:var(--muted)]">
            Our long-term plans for AI, research tools, digital twins, and institutional software.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {futureModules.map(({ title, text }) => (
              <GlassCard key={title} className="h-full p-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{text}</p>
              </GlassCard>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
