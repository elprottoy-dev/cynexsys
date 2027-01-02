import { ProductShowcase } from "@/components/product-showcase";
import ProjectsShowcase from "./projects/projects-showcase";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Brain, Building2, Cloud, Globe, Radar, Shield, Sparkles } from "lucide-react";
import { Reveal } from "@/components/animated";
import { Container, CTAButtons, GlassCard, Pill, SectionHeading, StatCard } from "@/components/ui";
import { NewsletterForm } from "@/components/newsletter-form";
import { futureModules, investorMetrics, projects, servicePillars, site, stats } from "@/lib/site";

import styles from "./home-motion.module.css";

const particles = [
  [5, 12, 2, 14, 3.8], [13, 32, 3, -12, 4.4], [20, 18, 2, 11, 4.7],
  [29, 42, 2, -14, 3.6], [37, 9, 3, 18, 4.5], [46, 28, 2, 15, 4.1],
  [54, 14, 3, -16, 4.6], [62, 49, 2, 18, 3.9], [71, 21, 2, -13, 4.4],
  [79, 34, 3, 14, 4.2], [88, 13, 2, -18, 4.7], [96, 40, 3, 12, 3.8],
];

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <section className={`${styles.hero} border-b border-[color:var(--line)] py-16 md:py-24`}>
        <div className={styles.particles} aria-hidden="true">
          {particles.map(([left, start, size, drift, duration]) => (
            <span key={left} style={{
              "--left": `${left}%`,
              "--start": `${start}%`,
              "--size": `${size}px`,
              "--drift": `${drift}px`,
              "--duration": `${duration}s`,
            } as CSSProperties} />
          ))}
        </div>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className={styles.intro}>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200">
                  <Sparkles className="h-4 w-4" />
                  Future-ready Research, Software, and intelligence systems
                </div>
              </div>
              <div>
                <h1 className="mt-7 max-w-5xl text-[2.8rem] font-black leading-[0.94] tracking-tight md:text-[5.4rem]">
                  Building digital systems that feel decades ahead and still work in the real world now.
                </h1>
              </div>
              <div>
                <p className="mt-7 max-w-3xl text-lg leading-8 text-[color:var(--muted)] md:text-xl">
                  Cynexsys IT is a future-facing research and technology company. We build AI systems, Digital software, Websites, Research software, geospatial intelligence platforms, institutional dashboards, and long-horizon digital products for organizations that need both credibility and ambition.
                </p>
              </div>
              <div>
                <CTAButtons />
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-cyan-300">
                  <Link href="#products" className="hover:underline">Product previews</Link>
                  <Link href="#projects" className="hover:underline">Project previews</Link>
                  <Link href="/services" className="hover:underline">Services and pricing</Link>
                </div>
              </div>
              <div className="mt-12 grid gap-4 md:grid-cols-4">
                {stats.map((item) => (
                  <StatCard key={item.label} value={item.value} label={item.label} />
                ))}
              </div>
            </div>

            <div className={styles.panel}>
              <div className={styles.panelInner}>
                <GlassCard className="p-5 md:p-6">
                  <div className="grid gap-5 rounded-[1.5rem] border border-[color:var(--line)] bg-[color:var(--panel)] p-5">
                    <div className="flex items-center justify-between gap-4 border-b border-[color:var(--line)] pb-4">
                      <div>
                        <div className="text-xs uppercase tracking-[0.35em] text-cyan-300">Command Surface</div>
                        <div className="mt-2 text-2xl font-black md:text-3xl">Cynexsys Capability Matrix</div>
                      </div>
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl border border-cyan-300/25 bg-black/40">
                        <Image src="/icon.png" alt="Cynexsys logo" fill sizes="80px" className="object-contain" />
                      </div>
                    </div>
                    <div className={`${styles.capabilities} grid gap-4 sm:grid-cols-2`}>
                      {[
                        [Brain, "AI Systems", "Assistants, retrieval, workflow agents, model routing"],
                        [Globe, "Research Tech", "GIS, climate, social data, insight tools"],
                        [Cloud, "Platform Engineering", "APIs, portals, data layers, admin systems"],
                        [Shield, "Infrastructure", "Cloud, security, deployment, observability"],
                      ].map(([Icon, title, desc]) => (
                        <div key={title as string} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4">
                          <Icon className="h-5 w-5 text-cyan-300" />
                          <div className="mt-3 font-semibold">{title as string}</div>
                          <div className="mt-2 text-sm leading-6 text-[color:var(--muted)]">{desc as string}</div>
                        </div>
                      ))}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                        <div className="text-xs uppercase tracking-[0.28em] text-cyan-100/85">Core Module</div>
                        <div className="mt-2 text-lg font-semibold">Software should increase intelligence, decision quality, and execution speed, not add complexity.</div>
                      </div>
                      <div className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] p-4">
                        <div className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Delivery model</div>
                        <div className="mt-2 text-lg font-semibold">Research, engineer, deploy, evolve.</div>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="aerospace" className="border-y border-[color:var(--line)] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Cynexsys Aerospace"
              title="Practical aerospace engineering, built through research and responsible prototyping."
              text="Cynexsys Aerospace is the emerging aerospace and autonomous-systems R&D vertical of Cynexsys. Its focus includes affordable UAV concepts, embedded electronics, payload integration, and aerial data applications for Bangladesh."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {[
              ["UAV systems", "Concept development and prototyping for compact, maintainable unmanned aircraft."],
              ["Embedded engineering", "Raspberry Pi, Arduino, GPIO, sensors, control electronics, and edge computing."],
              ["Aerial intelligence", "Potential applications in mapping, agriculture, environmental monitoring, infrastructure inspection, and disaster-response data."],
              ["Responsible testing", "Ground testing, documentation, operator training, and development aligned with applicable aviation requirements."],
            ].map(([title, description]) => (
              <Reveal key={title}>
                <GlassCard className="h-full p-6">
                  <div className="text-lg font-bold">{title}</div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{description}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
          <p className="mt-7 text-sm text-[color:var(--muted)]">Research and prototype development only; no claim is made here of aircraft certification or operational flight approval.</p>
          <Link href="/aerospace" className="mt-5 inline-flex items-center gap-2 text-cyan-300">Explore Cynexsys Aerospace <ArrowRight className="h-4 w-4" /></Link>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Who we are"
              title="A next generation company built at the intersection of research, software, and future systems."
              text="Cynexsys IT is designed to become more than a development studio. It is a series of technology firms that turns advanced ideas into deployable systems, blending design clarity, engineering discipline, research fluency, and product strategy."
            />
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <GlassCard className="p-8">
                <div className="text-sm uppercase tracking-[0.32em] text-cyan-300">Founder vision</div>
                <h3 className="mt-4 text-3xl font-black">The vision behind Cynexsys IT starts with one belief.</h3>
                <p className="mt-5 leading-8 text-[color:var(--muted)]">
                Cynexsys IT was founded in order to build the intelligence layer that helps organizations think, operate, and evolve with more clarity. Instead of making isolated tools, the company is designed to build connected systems, intelligent workflows, and reusable infrastructure that compound over time.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <Pill>Research led</Pill>
                  <Pill>Engineering disciplined</Pill>
                  <Pill>Investor HUB</Pill>
                  <Pill>Global HUB</Pill>
                </div>
              </GlassCard>
            </Reveal>
            <Reveal delay={0.08}>
              <GlassCard className="p-8">
                <div className="text-sm uppercase tracking-[0.32em] text-cyan-300">What we do</div>
                <h3 className="mt-4 text-3xl font-black"> Tech Industry Is Changing Every Second, Every Minute, Every Hour, Every Day.Build systems that can serve today and evolve into products tomorrow.</h3>
                <p className="mt-5 leading-8 text-[color:var(--muted)]">
                  We design AI systems, research platforms, cloud software, institutional dashboards, reporting engines, and digital transformation layers. The current service model funds a larger ambition: platform modules, reusable products, and future infrastructure systems such as SYNAPSE, OMNIA, NEXGRID, and AUTOFORGE.
                </p>
                <div className="mt-5">
                  <Link href="/about" className="inline-flex items-center gap-2 text-cyan-300">
                    Learn more about the company <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-y border-[color:var(--line)] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="What we do"
              title="Full spectrum digital capability for organizations that need more than generic software."
              text="Each service line is designed to stand alone and connect into a bigger capability stack, from AI tools to research platforms to scalable infrastructure."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {servicePillars.map((item, index) => {
              const Icon = [Brain, Globe, Cloud, Building2][index] ?? Brain;
              return (
              <Reveal key={item.title} delay={index * 0.06}>
                <GlassCard className="p-7 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
                      <Icon className="h-6 w-6 text-cyan-300" />
                    </div>
                    <div className="text-xs uppercase tracking-[0.28em] text-[color:var(--muted)]">Premium delivery</div>
                  </div>
                  <h3 className="mt-5 text-2xl font-black md:text-3xl">{item.title}</h3>
                  <p className="mt-4 leading-8 text-[color:var(--muted)]">{item.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.points.map((point) => <Pill key={point}>{point}</Pill>)}
                  </div>
                </GlassCard>
              </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Investment HUB"
              title="A market story that speaks to both clients and investors."
              text="Cynexsys IT sits inside several of the largest technology opportunity zones now accelerating around the world."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {investorMetrics.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.05}>
                <GlassCard className="p-6">
                  <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">{item.label}</div>
                  <div className="mt-4 text-4xl font-black">{item.value}</div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">
                    Cynexsys IT is positioned where intelligence, infrastructure, analytics, and automation intersect.
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="products" className="scroll-mt-28 border-y border-[color:var(--line)] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Products"
              title="Explore our products"
              text="Preview our interfaces and open a product page or workspace."
            />
          </Reveal>
          <div className="mt-10"><ProductShowcase /></div>
        </Container>
      </section>

      <section id="projects" className="scroll-mt-28 py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Projects"
              title="Explore our work"
              text="Browse our project designs and see the details behind each one."
            />
          </Reveal>
          <div className="mt-10"><ProjectsShowcase items={projects} /></div>
        </Container>
      </section>

      <section className="border-y border-[color:var(--line)] py-16 md:py-24">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Future of the company."
              title="A future systems roadmap designed to attract serious attention."
              text="Cynexsys IT is not presented as a single product startup. It is positioned as an intelligence company with a progression path from services to platforms to infrastructure."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {futureModules.slice(0, 8).map((item, index) => (
              <Reveal key={item.title} delay={index * 0.03}>
                <GlassCard className="p-6">
                  <div className="text-lg font-bold">{item.title}</div>
                  <p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{item.text}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/future" className="inline-flex items-center gap-2 text-cyan-300">
              Explore the full future map <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <GlassCard className="p-8 md:p-10">
                <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">Newsletter and waitlist</div>
                <h2 className="mt-4 text-4xl font-black md:text-5xl">Follow the future of Cynexsys IT.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
                  Join for investor updates, product thinking, AI architecture notes, and future system releases.
                </p>
                <div className="mt-6">
                  <NewsletterForm />
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.08}>
              <GlassCard className="p-8 md:p-10">
                <div className="text-sm uppercase tracking-[0.35em] text-cyan-300">What happens next</div>
                <div className="mt-4 grid gap-4">
                  {[
                    "Get project updates and delivery insights.",
                    " Founder, investor, and insights for deeper trust.",
                    " Take Part in Launching AI architecture and future systems to strengthen positioning.",
                    " Reduce complexity. Accelerate what matters.",
                  ].map((item) => (
                    <div key={item} className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--panel)] px-5 py-4 text-[color:var(--muted)]">
                      {item}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
