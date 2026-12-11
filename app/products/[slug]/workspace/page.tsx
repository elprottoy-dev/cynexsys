import { notFound, redirect } from "next/navigation";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.filter(({ workspaceUrl }) => workspaceUrl).map(({ slug }) => ({ slug }));
}

export default async function ProductWorkspace({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const workspaceUrl = products.find((product) => product.slug === slug)?.workspaceUrl;
  if (!workspaceUrl) notFound();
  redirect(workspaceUrl);
}
