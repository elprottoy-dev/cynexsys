import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { commercePackages, storeTemplates } from "@/lib/ecommerce";

export const metadata: Metadata = {
  title: "E-commerce Stores and Pricing",
  description: "Try Cynexsys IT storefront demos and compare e-commerce development packages in BDT and USD.",
};

export default function EcommercePage() {
  return (
    <PageShell
      eyebrow="E-commerce development"
      title="An online store built for your business."
      description="Try a storefront, compare packages, and choose how you want to sell online."
    >
      <div className="flex flex-wrap gap-4">
        <Link href="#storefronts" className="rounded-xl bg-cyan-300 px-5 py-3 font-semibold text-slate-950">Try the storefronts</Link>
        <Link href="#pricing" className="rounded-xl border border-[color:var(--line)] px-5 py-3 font-semibold">Compare pricing</Link>
      </div>

      <section id="storefronts" className="mt-12 scroll-mt-32">
        <h2 className="text-3xl font-black">Storefront templates</h2>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          {storeTemplates.map((template) => (
            <GlassCard key={template.slug} className="h-full">
              <Link href={`/services/ecommerce/${template.slug}`} className="block">
                <div className="relative aspect-[16/10]">
                  <Image src={`/ecommerce/${template.slug}.webp`} alt={template.imageAlt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-sm text-cyan-300">{template.industry}</p>
                  <h3 className="mt-2 text-2xl font-bold">{template.name}</h3>
                  <p className="mt-3 leading-7 text-[color:var(--muted)]">{template.description}</p>
                  <span className="mt-4 inline-block font-semibold text-cyan-300">Open storefront demo</span>
                </div>
              </Link>
            </GlassCard>
          ))}
        </div>
      </section>

      <section id="pricing" className="mt-14 scroll-mt-32">
        <h2 className="text-3xl font-black">Store development pricing</h2>
        <p className="mt-3 text-[color:var(--muted)]">One-time starting prices in Bangladeshi taka and US dollars.</p>
        <div className="mt-5 grid gap-6 lg:grid-cols-3">
          {commercePackages.map((plan) => (
            <GlassCard key={plan.slug} className="h-full [&>div:last-child]:h-full">
              <div className="flex h-full flex-col p-6">
                <h3 className="text-2xl font-bold">{plan.name}</h3>
                <p className="mt-2 text-[color:var(--muted)]">{plan.audience}</p>
                <p className="mt-5 text-3xl font-black"><span className="sr-only">Starting at </span>৳{plan.bdt}</p>
                <p className="mt-1 font-semibold text-cyan-300">US${plan.usd}</p>
                <ul className="my-5 flex-1 list-disc space-y-2 ps-5 text-[color:var(--muted)]">
                  {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <p className="border-t border-[color:var(--line)] pt-4 text-sm"><strong>Technologies</strong><span className="mt-1 block text-[color:var(--muted)]">{plan.stack}</span></p>
                <Link href={{ pathname: "/contact", query: { plan: plan.slug } }} className="mt-5 inline-flex justify-center rounded-xl border border-cyan-300/30 px-4 py-2.5 font-semibold text-cyan-300 hover:underline">Ask about {plan.name}</Link>
              </div>
            </GlassCard>
          ))}
        </div>
        <p className="mt-5 max-w-4xl text-sm leading-6 text-[color:var(--muted)]">
          The written quote confirms scope and billing currency. Domain registration, hosting, paid extensions, and payment or courier fees are separate. Integrations depend on provider support and merchant approval. Marketplaces, B2B, ERP/POS sync, and ongoing maintenance are quoted to scope.
        </p>
      </section>
    </PageShell>
  );
}
