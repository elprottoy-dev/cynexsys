"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Activity, Boxes, CheckCircle2, Compass, Factory, Globe2, Layers3, RadioTower, ShieldCheck, Wrench } from "lucide-react";

const capabilities = [
  { icon: Compass, title: "Survey & mapping", text: "Aerial data capture workflows for land, infrastructure, agriculture and environmental assessment." },
  { icon: Activity, title: "Inspection & monitoring", text: "Visual inspection support for industrial assets, facilities and hard-to-reach infrastructure." },
  { icon: Globe2, title: "Climate & disaster response", text: "Situational data products for flood assessment, coastal monitoring and emergency planning." },
  { icon: Wrench, title: "Maintenance & support", text: "Inspection records, repair coordination, operator support and lifecycle documentation." },
];

const workstreams = [
  ["01", "Engineering & integration", "Design reusable modules, integrate commercially available components and maintain clear product documentation."],
  ["02", "Local assembly", "Build small batches in-house; outsource non-core cutting, printing and fabrication to vetted local suppliers."],
  ["03", "Quality assurance", "Use affordable test equipment, repeatable checklists, component traceability and safe, authorised test procedures."],
  ["04", "Training & lifecycle", "Operator familiarisation, maintenance planning and after-sales support."],
];

const principles = [
  "Civil and non-weaponised applications",
  "Human oversight and accountable operations",
  "Documented quality and product traceability",
  "Regulatory compliance before flight activity",
  "Responsible data handling and privacy",
  "Local capability development in Bangladesh",
];

export default function AerospacePage() {
  return (
    <main className="overflow-hidden">
      <section className="relative border-b border-[color:var(--line)] py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden="true">
          <div className="absolute -right-24 top-0 h-[30rem] w-[30rem] rounded-full bg-cyan-400/10 blur-[110px]" />
          <div className="absolute left-0 top-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.045)_1px,transparent_1px)] bg-[size:52px_52px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-6 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.24em] text-cyan-200">
              <RadioTower className="h-4 w-4" /> Cynexsys technology division
            </div>
            <p className="mt-8 text-sm font-semibold uppercase tracking-[.34em] text-cyan-300">Aerospace • UAV systems • Engineering</p>
            <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[.98] tracking-tight md:text-7xl">
              Building Bangladesh’s next generation of aviation capability.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[color:var(--muted)] md:text-xl">
              Cynexsys Aerospace is a lean, Bangladesh-first aviation technology initiative. We aim to develop affordable modular UAV platforms and practical aerial data systems through local engineering, smart integration and a scalable partner-led production network.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/contact?subject=Aerospace%20enquiry" className="inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-200">
                Discuss a project <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#capabilities" className="inline-flex items-center gap-2 rounded-2xl border border-[color:var(--line)] px-6 py-3.5 font-semibold transition hover:border-cyan-300/40 hover:text-cyan-200">
                Explore capabilities <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-[color:var(--line)] pt-6 text-sm text-[color:var(--muted)]">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> Civil applications</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> Bangladesh-focused</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-300" /> Compliance-led</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2.5rem] bg-cyan-400/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950 p-5 shadow-2xl shadow-cyan-950/40 md:p-7">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[.35em] text-cyan-300">Aerial systems lab</p>
                  <p className="mt-1 text-lg font-bold text-white">Concept & capability overview</p>
                </div>
                <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-200"><Layers3 className="h-6 w-6" /></div>
              </div>
              <div className="relative my-8 flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,.15),transparent_58%),linear-gradient(145deg,#0b1726,#07101b)]">
                <div className="absolute inset-6 rounded-full border border-dashed border-cyan-200/20" />
                <div className="absolute inset-14 rounded-full border border-cyan-200/15" />
                <div className="absolute h-px w-full bg-cyan-200/10" />
                <div className="absolute h-full w-px bg-cyan-200/10" />
                <div className="absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/20" />
                <div className="relative flex h-32 w-48 items-center justify-center rounded-[2rem] border border-cyan-200/40 bg-slate-900/90 shadow-[0_0_55px_rgba(34,211,238,.16)]">
                  <div className="absolute -left-9 top-1/2 h-2 w-16 -translate-y-1/2 rounded-full bg-cyan-200/70" />
                  <div className="absolute -right-9 top-1/2 h-2 w-16 -translate-y-1/2 rounded-full bg-cyan-200/70" />
                  <div className="absolute -top-8 left-1/2 h-12 w-2 -translate-x-1/2 rounded-full bg-cyan-200/60" />
                  <div className="absolute -bottom-8 left-1/2 h-12 w-2 -translate-x-1/2 rounded-full bg-cyan-200/60" />
                  <div className="h-16 w-16 rounded-full border border-cyan-200/40 bg-cyan-300/10" />
                  <div className="absolute h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_20px_6px_rgba(103,232,249,.55)]" />
                </div>
                <span className="absolute bottom-4 left-4 text-[9px] uppercase tracking-[.28em] text-cyan-100/50">Illustrative systems graphic • not a product specification</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[["DESIGN", "Requirements"], ["BUILD", "Integration"], ["VERIFY", "Quality"]].map(([a,b]) => <div key={a} className="rounded-xl border border-white/10 bg-white/[.035] p-3"><p className="text-[9px] tracking-[.25em] text-cyan-300">{a}</p><p className="mt-1 text-xs font-semibold text-white">{b}</p></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[color:var(--line)] py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 md:px-6 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
          <div><p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Our direction</p><h2 className="mt-4 text-3xl font-black md:text-4xl">Local capability.<br />Real-world utility.</h2></div>
          <p className="max-w-3xl text-lg leading-8 text-[color:var(--muted)]">Built to keep costs low: start with a 2–3-person core team, a compact workshop and a small number of validated civilian products. Use off-the-shelf components where appropriate, open engineering tools, local suppliers and outsourced specialist fabrication. Keep core system integration, software, configuration control and quality assurance in-house. Scale equipment, staff and production only when customer demand is proven. Potential institutional markets include Bangladesh Air Force, Border Guard Bangladesh (BGB), disaster-management agencies, universities and commercial operators; no contract, endorsement or certification is implied.</p>
        </div>
      </section>

      <section id="capabilities" className="scroll-mt-28 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Capability areas</p><h2 className="mt-4 text-4xl font-black md:text-5xl">Affordable, modular aerial technology for Bangladesh.</h2><p className="mt-5 text-lg leading-8 text-[color:var(--muted)]">Start with practical civilian use cases: mapping, agriculture, infrastructure inspection, environmental research and flood or coastal assessment. Reuse common modules and service processes to avoid expensive one-off builds.</p></div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {capabilities.map(({icon: Icon,title,text}) => <article key={title} className="group rounded-3xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6 transition hover:-translate-y-1 hover:border-cyan-300/30"><div className="inline-flex rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-3 text-cyan-300"><Icon className="h-6 w-6" /></div><h3 className="mt-6 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{text}</p></article>)}
          </div>
        </div>
      </section>

      <section className="border-y border-[color:var(--line)] bg-[color:var(--panel)]/50 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-6 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">How we build</p><h2 className="mt-4 text-4xl font-black md:text-5xl">Start lean. Standardise. Scale when orders arrive.</h2><p className="mt-5 leading-8 text-[color:var(--muted)]">The proposed 2027 model avoids a large factory at the beginning. A 2–3-person team works from a compact engineering lab, assembles small batches, validates each product and uses local partner workshops for non-core fabrication. Add production stations and staff only against a credible order pipeline.</p><div className="mt-8 flex items-center gap-3 rounded-2xl border border-cyan-300/20 bg-cyan-300/5 p-4"><Factory className="h-7 w-7 shrink-0 text-cyan-300" /><p className="text-sm leading-6 text-[color:var(--muted)]">Low-overhead operating model: compact lab, modular designs, local sourcing where practical, partner-led fabrication, in-house integration and documented quality checks.</p></div></div>
          <div className="grid gap-4 sm:grid-cols-2">{workstreams.map(([n,title,text]) => <article key={n} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-6"><p className="text-sm font-black tracking-[.2em] text-cyan-300">{n}</p><h3 className="mt-4 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">{text}</p></article>)}</div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Responsible by design</p><h2 className="mt-4 text-4xl font-black md:text-5xl">Trust is part of the engineering.</h2></div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{principles.map((item) => <div key={item} className="flex items-start gap-3 rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-5"><ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" /><span className="text-sm font-medium leading-6">{item}</span></div>)}</div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-slate-950 p-8 md:p-14">
            <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-cyan-400/15 blur-[90px]" />
            <div className="relative max-w-3xl"><p className="text-xs font-bold uppercase tracking-[.3em] text-cyan-300">Build with Cynexsys</p><h2 className="mt-4 text-4xl font-black text-white md:text-5xl">Build smarter aviation technology — with a lean Bangladesh team.</h2><p className="mt-5 leading-8 text-slate-300">For Bangladeshi research institutions, industrial customers, local fabrication partners and eligible public-sector procurement enquiries, contact the Cynexsys team.</p><Link href="/contact?subject=Aerospace%20partnership" className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-cyan-300 px-6 py-3.5 font-bold text-slate-950 transition hover:bg-cyan-200">Contact Cynexsys <ArrowUpRight className="h-4 w-4" /></Link><p className="mt-5 text-xs text-slate-400">Cynexsys Aerospace is a proposed business division. Product availability, approvals and partnerships are subject to validation and formal agreements.</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
