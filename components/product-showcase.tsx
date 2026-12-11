import Link from "next/link";
import { PortfolioBanner, portfolioCardClass } from "@/components/portfolio-banner";
import { Reveal } from "@/components/animated";
import { GlassCard } from "@/components/ui";
import { products } from "@/lib/products";

export function ProductShowcase() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {products.map((item, index) => (
        <Reveal key={item.slug} delay={index * 0.05}>
          <GlassCard className={portfolioCardClass}>
            <PortfolioBanner slug={item.slug} title={item.name} />
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="text-sm uppercase tracking-[0.3em] text-cyan-300">{item.tag}</div>
              <h2 className="mt-3 text-3xl font-black tracking-[0.12em]">{item.name}</h2>
              <p className="mt-5 flex-1 leading-8 text-[color:var(--muted)]">{item.summary}</p>
              <div className="mt-5 flex flex-wrap gap-4">
                <Link href={`/products/${item.slug}/workspace`} className="font-semibold text-cyan-300">{item.workspaceUrl ? "Sign in to ERP" : "Open workspace"}</Link>
                <Link href={`/products/${item.slug}`} className="text-cyan-300">Open product page</Link>
                {item.slug === "autoforge" && <Link href="/products/autoforge/quality-check" className="text-cyan-300">Field Data Quality Checks</Link>}
                {item.slug === "nexgrid" && <Link href="/products/nexgrid/indicator-report" className="text-cyan-300">Survey indicator reporting</Link>}
              </div>
            </div>
          </GlassCard>
        </Reveal>
      ))}
    </div>
  );
}
