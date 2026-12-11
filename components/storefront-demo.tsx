"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import type { StoreTemplate } from "@/lib/ecommerce";

const money = (amount: number) => `৳${amount.toLocaleString("en-BD")}`;

export function StorefrontDemo({ store }: { store: StoreTemplate }) {
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const categories = ["All", ...new Set(store.products.map((product) => product.category))];
  const visible = store.products.filter((product) => category === "All" || product.category === category);
  const cartItems = store.products.filter((product) => cart[product.name] > 0);
  const quantity = cartItems.reduce((sum, product) => sum + cart[product.name], 0);
  const total = cartItems.reduce((sum, product) => sum + product.price * cart[product.name], 0);

  function update(name: string, change: number) {
    setCart((current) => ({ ...current, [name]: Math.max(0, (current[name] ?? 0) + change) }));
  }

  return (
    <section className="bg-[var(--store-bg)] text-[color:var(--store-ink)]" style={{
      "--store-bg": store.style.background,
      "--store-ink": store.style.ink,
      "--store-accent": store.style.accent,
    } as CSSProperties}>
      <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-current/15 pb-4 text-sm font-semibold">
          <Link href="/services/ecommerce" className="hover:underline">Back to storefronts</Link>
          <a href="#demo-cart" className="hover:underline" aria-live="polite">Sample cart ({quantity})</a>
        </div>
        <div className="grid items-stretch overflow-hidden rounded-2xl bg-white/50 sm:mt-5 md:grid-cols-2">
          <div className="flex flex-col justify-center p-6 sm:p-10">
            <p className="text-sm font-semibold text-[color:var(--store-accent)]">{store.name} · Demo store</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">{store.headline}</h1>
            <p className="mt-4 leading-7">{store.description}</p>
            <a href="#collection" className="mt-5 self-start rounded-lg bg-[var(--store-accent)] px-4 py-2.5 font-semibold text-white">Shop the sample collection</a>
          </div>
          <div className="relative min-h-56 md:min-h-96">
            <Image src={`/ecommerce/${store.slug}.webp`} alt={store.imageAlt} fill priority sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
          </div>
        </div>

        <div id="collection" className="scroll-mt-32 py-9">
          <h2 className="font-serif text-3xl">Sample collection</h2>
          <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter by category">
            {categories.map((label) => (
              <button type="button" key={label} aria-pressed={category === label} onClick={() => setCategory(label)}
                className={`rounded-full border px-3 py-2 text-sm ${category === label ? "border-[var(--store-accent)] bg-[var(--store-accent)] text-white" : "border-current/25"}`}>{label}</button>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visible.map((product) => (
              <article key={product.name} className="rounded-xl border border-current/15 bg-white/55 p-4">
                <p className="text-sm text-[color:var(--store-accent)]">{product.category}</p>
                <h3 className="mt-1 font-serif text-xl">{product.name}</h3>
                <p className="mt-2 font-semibold">{money(product.price)}</p>
                <button type="button" onClick={() => update(product.name, 1)} aria-label={`Add ${product.name} to sample cart`}
                  className="mt-3 rounded-lg border border-current/30 px-3 py-2 text-sm font-semibold hover:bg-white">Add to cart</button>
              </article>
            ))}
          </div>
        </div>

        <div id="demo-cart" className="mb-6 scroll-mt-32 rounded-xl border border-current/15 bg-white/55 p-5">
          <h2 className="font-serif text-2xl">Sample cart</h2>
          {cartItems.length === 0 ? <p className="mt-2">Your cart is empty.</p> : (
            <ul className="mt-3 space-y-3">
              {cartItems.map((product) => <li key={product.name} className="flex flex-wrap items-center justify-between gap-2">
                <span>{product.name} × {cart[product.name]}</span>
                <div className="flex items-center gap-3">
                  <span>{money(product.price * cart[product.name])}</span>
                  <button type="button" onClick={() => update(product.name, -1)} aria-label={`Remove one ${product.name}`} className="rounded border border-current/25 px-2 py-1">Remove one</button>
                </div>
              </li>)}
            </ul>
          )}
          <p className="mt-3 font-semibold">Subtotal {money(total)}</p>
          <p className="mt-2 text-sm">This demo uses sample products and does not accept orders or payments.</p>
        </div>
        <Link href="/services/ecommerce#pricing" className="inline-flex rounded-xl bg-[var(--store-accent)] px-5 py-3 font-semibold text-white">See development pricing</Link>
      </div>
    </section>
  );
}
