import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StorefrontDemo } from "@/components/storefront-demo";
import { storeTemplates } from "@/lib/ecommerce";

type Props = { params: Promise<{ template: string }> };

export function generateStaticParams() {
  return storeTemplates.map(({ slug }) => ({ template: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { template } = await params;
  const store = storeTemplates.find(({ slug }) => slug === template);
  return store ? { title: `${store.name} Storefront Demo`, description: store.description } : {};
}

export default async function StorefrontPage({ params }: Props) {
  const { template } = await params;
  const store = storeTemplates.find(({ slug }) => slug === template);
  if (!store) notFound();
  return <StorefrontDemo store={store} />;
}
