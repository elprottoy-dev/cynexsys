import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { frameworkLetters } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delivery Framework",
  description: "How Cynexsys IT scopes, designs, builds, releases, and improves software, with concrete deliverables and primary references.",
};

const stages = [
  {
    id: "discover",
    title: "Define the problem",
    work: "Observe the current workflow and interview the people who use it. Identify where work slows down, who owns the data, and what would improve for users. Agree on a measurable outcome before committing to a build.",
    evidence: "A workflow map, a scoped first release, a baseline, and a named decision owner.",
    source: "GOV.UK Service Manual · Discovery",
    url: "https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works",
  },
  {
    id: "design",
    title: "Design and test the workflow",
    work: "Walk through the main task with representative users. Include the error, empty, and permission states. Check whether the workflow works with a keyboard and at mobile sizes before the team commits to the interface.",
    evidence: "Tested screens, documented accessibility checks, and acceptance criteria for the core task.",
    source: "W3C · Web Content Accessibility Guidelines 2.2",
    url: "https://www.w3.org/TR/WCAG22/",
  },
  {
    id: "build",
    title: "Build a complete first workflow",
    work: "Connect the interface to persistent data and enforce access on the server. Make validation and failure handling part of the workflow. Test both permitted and denied actions before using sensitive information.",
    evidence: "Versioned changes, a test environment, and recorded results for core workflows and access rules.",
    source: "NIST · Secure Software Development Framework",
    url: "https://csrc.nist.gov/pubs/sp/800/218/final",
  },
  {
    id: "release",
    title: "Release with a recovery path",
    work: "Run the main user journeys against the release candidate. Assign an owner for incidents, rehearse recovery for stateful services, and configure alerts around signals such as errors, latency, traffic, and resource saturation.",
    evidence: "Release checks, a rollback or recovery procedure, and an owner for production alerts.",
    source: "Google SRE · Monitoring Distributed Systems",
    url: "https://sre.google/sre-book/monitoring-distributed-systems/",
  },
  {
    id: "operate",
    title: "Measure and improve after launch",
    work: "Compare the outcome to the baseline and use support requests to find recurring problems. Review delivery metrics such as change lead time and recovery time in the context of the same service.",
    evidence: "A review of user outcomes, a prioritized improvement list, and a handover for ongoing support.",
    source: "DORA · Software delivery performance metrics",
    url: "https://dora.dev/guides/dora-metrics/",
  },
];

export default function FrameworkPage() {
  return (
    <PageShell
      eyebrow="Framework"
      title="How Cynexsys IT delivers software"
      description="A guide to what we test, what we hand over, and what clients can review at each stage."
    >
      <nav aria-label="Delivery stages" className="flex flex-wrap gap-3">
        {stages.map((stage) => (
          <Link key={stage.id} href={`#${stage.id}`} className="rounded-xl border border-[color:var(--line)] px-4 py-2.5 font-semibold text-cyan-300 hover:underline">
            {stage.title}
          </Link>
        ))}
      </nav>

      <ol className="mt-8 grid gap-5">
        {stages.map((stage) => (
          <li key={stage.id} id={stage.id} className="scroll-mt-36">
            <GlassCard className="p-6 sm:p-8">
              <div className="grid gap-5 lg:grid-cols-[1.8fr_1fr]">
                <div>
                  <h2 className="text-2xl font-black">{stage.title}</h2>
                  <p className="mt-3 max-w-3xl leading-8 text-[color:var(--muted)]">{stage.work}</p>
                </div>
                <div className="border-t border-[color:var(--line)] pt-4 lg:border-s lg:border-t-0 lg:ps-5 lg:pt-0">
                  <h3 className="font-bold">What clients can review</h3>
                  <p className="mt-2 leading-7 text-[color:var(--muted)]">{stage.evidence}</p>
                  <a href={stage.url} className="mt-3 inline-block text-sm font-semibold text-cyan-300 hover:underline">{stage.source}</a>
                </div>
              </div>
            </GlassCard>
          </li>
        ))}
      </ol>

      <section className="mt-12" aria-labelledby="framework-example">
        <GlassCard className="p-6 sm:p-8">
          <h2 id="framework-example" className="text-2xl font-black">Example of a research dashboard</h2>
          <p className="mt-3 max-w-4xl leading-8 text-[color:var(--muted)]">
            Start with one indicator and the spreadsheet that feeds it. Agree on the definition with the research team,
            then build a workflow that imports valid records and flags rejected rows. Check that a reviewer can trace
            the displayed value back to the source and that only authorized users can export raw records. After launch,
            compare the time needed to prepare a report against the original spreadsheet process.
          </p>
        </GlassCard>
      </section>

      <section className="mt-12" aria-labelledby="civilize-principles">
        <h2 id="civilize-principles" className="text-3xl font-black">The C.I.V.I.L.I.Z.E. principles</h2>
        <p className="mt-3 max-w-3xl leading-7 text-[color:var(--muted)]">
          Cynexsys IT uses these principles to evaluate decisions about design, infrastructure, and growth.
        </p>
        <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {frameworkLetters.map(([letter, word, description]) => (
            <GlassCard key={word} className="h-full p-6">
              <h3 className="text-lg font-bold"><span className="me-2 text-cyan-300" aria-hidden="true">{letter}</span>{word}</h3>
              <p className="mt-3 leading-7 text-[color:var(--muted)]">{description}</p>
            </GlassCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
