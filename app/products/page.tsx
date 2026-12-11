import type { Metadata } from "next";
import Link from "next/link";
import { ProductShowcase } from "@/components/product-showcase";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = {
  title: "Products",
  description: "Explore Cynexsys IT products including Cynexsys ERP, SYNAPSE, OMNIA, NEXGRID, and AUTOFORGE.",
};

export default function ProductsPage() {
  return (
    <PageShell
      eyebrow="Products"
      title="Cynexsys products"
      description="Explore tools for business operations, document search, task tracking, data profiling, and workflow automation."
    >
      <Link href="/assistant" className="mb-8 inline-block rounded-lg bg-cyan-300 px-5 py-3 font-semibold text-slate-950">Open Cynexsys Assistant</Link>
      <ProductShowcase />
    </PageShell>
  );
}
