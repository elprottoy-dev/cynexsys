import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { researchLibrary } from "@/lib/research-library";

export const metadata: Metadata = {
  title: "Research Library",
  description: "Publications, official reports, and open data sources on climate, environmental monitoring, and field research in Bangladesh.",
};

export default function ResearchPage() {
  return (
    <PageShell
      eyebrow="Research"
      title="Research library"
      description="Read our co-authored publications and explore reports, datasets, and methods for Bangladesh research."
    >
      <nav aria-label="Research library sections" className="flex flex-wrap gap-3">
        {researchLibrary.map((section) => (
          <Link key={section.id} href={`#${section.id}`} className="rounded-xl border border-[color:var(--line)] bg-[color:var(--panel)] px-4 py-2.5 font-semibold text-cyan-300 hover:underline">
            {section.title}
          </Link>
        ))}
      </nav>

      {researchLibrary.map((section) => (
        <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`} className="mt-12 scroll-mt-36">
          <h2 id={`${section.id}-heading`} className="text-3xl font-black">{section.title}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[color:var(--muted)]">{section.description}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {section.entries.map((entry) => (
              <GlassCard key={entry.url} className="h-full [&>div:last-child]:h-full">
                <article className="flex h-full flex-col p-6">
                  <p className="text-sm font-semibold text-cyan-300">{entry.source}</p>
                  <h3 className="mt-2 text-xl font-bold leading-snug">{entry.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-[color:var(--muted)]">{entry.summary}</p>
                  {"identifier" in entry && <p className="mt-4 text-sm text-[color:var(--muted)]">{entry.identifier}</p>}
                  <a href={entry.url} className="mt-4 self-start font-semibold text-cyan-300 hover:underline" aria-label={`${entry.label}: ${entry.title}`}>
                    {entry.label}
                  </a>
                </article>
              </GlassCard>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
