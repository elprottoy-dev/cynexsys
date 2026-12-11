import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Reveal } from "@/components/animated";
import { GlassCard, Pill } from "@/components/ui";
import { servicePricing } from "@/lib/service-pricing";
import { servicePillars } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Professional service lines across AI systems, research software, cloud architecture, and institutional digital transformation.",
};

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Services"
      title="What we do, from strategy to production grade delivery."
      description="Each service line is designed to solve real problems now and create reusable value later."
    >
      <GlassCard className="mb-6 p-6 sm:p-8">
        <h2 className="text-3xl font-black">E-commerce development</h2>
        <p className="mt-3 max-w-2xl text-[color:var(--muted)]">Try three storefront demos and compare packages for your online store in BDT and USD.</p>
        <Link href="/services/ecommerce" className="mt-5 inline-block font-semibold text-cyan-300 hover:underline">View storefront templates and pricing</Link>
      </GlassCard>
      <div className="grid gap-6 md:grid-cols-2">
        {servicePillars.map((item, index) => {
          const price = servicePricing.find((entry) => entry.title === item.title);
          return (
            <Reveal key={item.title} delay={index * 0.06}>
              <GlassCard className="h-full [&>div:last-child]:h-full">
                <div className="flex h-full flex-col p-6 sm:p-8">
                  <h2 className="text-3xl font-black">{item.title}</h2>
                  <p className="mt-4 leading-8 text-[color:var(--muted)]">{item.text}</p>
                  <div className="mt-5 flex flex-1 flex-wrap content-start gap-2">
                    {item.points.map((point) => <Pill key={point}>{point}</Pill>)}
                  </div>
                  {price && (
                    <div className="mt-6 border-t border-[color:var(--line)] pt-5">
                      <p className="text-sm font-semibold text-[color:var(--muted)]">One-time starting price</p>
                      <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <strong className="text-3xl font-black">৳{price.bdt}</strong>
                        <span className="font-semibold text-cyan-300">US${price.usd}</span>
                      </p>
                      <p className="mt-3 leading-7 text-[color:var(--muted)]">{price.scope}</p>
                      <Link href={{ pathname: "/contact", query: { service: price.slug } }} className="mt-4 inline-block font-semibold text-cyan-300 hover:underline">
                        Request a quote
                      </Link>
                    </div>
                  )}
                </div>
              </GlassCard>
            </Reveal>
          );
        })}
      </div>
      <p className="mt-6 max-w-4xl text-sm leading-6 text-[color:var(--muted)]">
        The written quote confirms scope and billing currency. Hosting, AI and API usage, paid licenses,
        data migration, and ongoing support are quoted separately where applicable.
      </p>
    </PageShell>
  );
}
