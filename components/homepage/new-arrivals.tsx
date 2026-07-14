"use client";

import { homepageNewArrivalSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

export function NewArrivals() {
  const products = getProductsBySlugs(homepageNewArrivalSlugs);

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mb-12 flex items-end justify-between gap-4 md:mb-16">
          <div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
              New Arrivals
            </h2>
            <p className="mt-3 text-muted-foreground">Fresh pieces for the season ahead.</p>
          </div>
          <Link
            href="/new-arrivals"
            className="hidden text-sm font-medium text-foreground/70 transition-colors hover:text-foreground sm:block"
          >
            View all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-3 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
