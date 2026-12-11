import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard, Pill } from "@/components/ui";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founder",
  description: "Khaled Md Mehzabin Alam Prottoy’s story of building Cynexsys IT through a virtual office, early projects, and a growing team.",
};

const challenges = [
  {
    title: "Earn trust before you have a track record",
    text: "Early clients are taking a chance on the team. A working demo, a clear scope, and an honest account of what is still a prototype give them something concrete to judge.",
  },
  {
    title: "Choose what to build first",
    text: "Time and cash are limited, especially when client work and product development compete for the same people. A useful first release solves one problem well and gives the team evidence for what to invest in next.",
  },
  {
    title: "Hand over the work as the team grows",
    text: "In an online shift, a teammate should be able to pick up a task without waiting for the previous person to come back. Clear ownership and written decisions help the team move even when the founder is offline.",
  },
  {
    title: "Budget for the work after launch",
    text: "Deployment starts a new set of responsibilities. Support, updates, and the cost of running a system need space in the plan so clients can rely on it after the first release.",
  },
];

export default function FounderPage() {
  return (
    <PageShell eyebrow="Founder" title={site.founder} description="The story behind Cynexsys IT, from a virtual office to a team building research and operational software.">
      <figure className="mx-auto mb-8 max-w-3xl overflow-hidden rounded-2xl border border-[color:var(--line)]">
        <Image src="/founder/prottoy-speaking.jpg" alt="Khaled Md Mehzabin Alam Prottoy speaking into a microphone beside a presentation screen." width={940} height={788} sizes="(max-width: 768px) 100vw, 768px" className="h-auto w-full" />
      </figure>
      <article aria-labelledby="founding-story">
        <GlassCard className="p-6 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_16rem] lg:gap-12">
            <div className="max-w-3xl">
              <h2 id="founding-story" className="text-3xl font-black leading-tight sm:text-4xl">Building Cynexsys IT</h2>
              <h3 className="mt-7 text-xl font-bold">The virtual office</h3>
              <p className="mt-3 leading-8 text-[color:var(--muted)]">
                Prottoy founded Cynexsys IT on January 9, 2019. The company began operating during the COVID-19 pandemic, with a virtual office as its shared workplace. Colleagues worked remotely in online shifts, handing projects over as one shift ended and the next began. Most of the projects in the portfolio took shape during that period.
              </p>
              <h3 className="mt-7 text-xl font-bold">From projects to products</h3>
              <p className="mt-3 leading-8 text-[color:var(--muted)]">
                Research software sits close to the work people do every day. A useful tool helps a team collect information, see what needs attention, and make a decision. That focus shows up in the portfolio today, from expense tracking in SpendoX to operational workflows in Cynexsys ERP. Some ideas are available as demos, where people can try the workflow and see how it fits their needs.
              </p>
              <h3 className="mt-7 text-xl font-bold">Making room for the team</h3>
              <p className="mt-3 leading-8 text-[color:var(--muted)]">
                Today, Cynexsys IT has 12 employees. The virtual-office experience still informs how the team collaborates across research, design, and engineering. For a founder, the challenge shifts as the company grows. Early on, the work is getting a project out the door. Over time, it becomes giving people enough context and ownership to carry that work forward themselves.
              </p>
            </div>
            <aside aria-label="Company milestones" className="self-start rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
              <dl className="grid gap-5">
                <div><dt className="text-sm text-[color:var(--muted)]">Founded</dt><dd className="mt-1 font-semibold"><time dateTime="2019-01-09">January 9, 2019</time></dd></div>
                <div><dt className="text-sm text-[color:var(--muted)]">Operations began</dt><dd className="mt-1 font-semibold">During COVID-19</dd></div>
                <div><dt className="text-sm text-[color:var(--muted)]">Team today</dt><dd className="mt-1 font-semibold">12 employees</dd></div>
              </dl>
            </aside>
          </div>
        </GlassCard>
      </article>

      <section aria-labelledby="founder-challenges" className="mt-12">
        <h2 id="founder-challenges" className="text-3xl font-black">Challenges founders face</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {challenges.map(({ title, text }) => (
            <GlassCard key={title} className="h-full p-6 sm:p-7">
              <h3 className="text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-[color:var(--muted)]">{text}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      <section aria-labelledby="founder-vision" className="mt-12">
        <GlassCard className="p-6 sm:p-8">
          <h2 id="founder-vision" className="text-2xl font-black">What we’re building toward</h2>
          <p className="mt-3 max-w-3xl leading-8 text-[color:var(--muted)]">
            Build useful software around the way organizations work, then turn the parts that serve more than one team into products they can adapt.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["AI systems", "Research software", "Institutional software", "Business software", "VR systems", "Hosting", "Cloud infrastructure", "Geospatial workflows", "Product strategy"].map((item) => <Pill key={item}>{item}</Pill>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-semibold text-cyan-300">
            <Link href="/about" className="hover:underline">About Cynexsys IT</Link>
            <Link href="/projects" className="hover:underline">Explore the projects</Link>
          </div>
        </GlassCard>
      </section>
    </PageShell>
  );
}
