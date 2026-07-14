"use client";

import { homepageBestsellerSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function BestSellers() {
  const products = getProductsBySlugs(homepageBestsellerSlugs);

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-4 md:mb-16">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              Best Sellers
            </h2>
            <p className="mt-3 text-muted-foreground">Customer favorites, quietly exceptional.</p>
          </div>
          <Link
            href="/best-sellers"
            className="hidden text-sm font-medium text-foreground/70 transition-colors hover:text-foreground sm:block"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
