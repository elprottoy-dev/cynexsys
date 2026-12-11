import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { GlassCard } from "@/components/ui";
import { Autoforge, Nexgrid, Omnia, Synapse } from "@/cynexsys-platform/workspace";
import { products } from "@/lib/products";

const workspaces = { synapse: Synapse, omnia: Omnia, nexgrid: Nexgrid, autoforge: Autoforge };

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductWorkspace({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find(entry => entry.slug === slug);
  if (!product) notFound();
  if (product.workspaceUrl) redirect(product.workspaceUrl);
  const Workspace = workspaces[product.slug as keyof typeof workspaces];
  return <PageShell eyebrow="Personal workspace" title={product.name} description="Work is saved in this browser. Export records for a portable copy.">
    <GlassCard className="p-5 md:p-8"><Workspace /></GlassCard>
    <nav className="mt-6 flex flex-wrap gap-5 text-cyan-400" aria-label="Product links">
      <Link href={`/products/${slug}`}>Product overview</Link>
      {slug === "autoforge" && <Link href="/products/autoforge/quality-check">Field Data Quality Checks</Link>}
      {slug === "nexgrid" && <Link href="/products/nexgrid/indicator-report">Survey indicator reporting</Link>}
      <a href="https://github.com/elprottoy-dev/cynexsys/tree/main/cynexsys-platform">Source on GitHub</a>
    </nav>
  </PageShell>;
}
