"use client";

import Image from "next/image";
import Link from "next/link";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

export function CategoryCarousel() {
  return (
    <section className="bg-muted/50 py-20 md:py-28">
      <Container>
        <div className="mb-12 text-center md:mb-16">
          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Shop By Category
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Explore every corner of modern living.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group relative overflow-hidden bg-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <span className="font-heading text-base font-medium tracking-tight text-white md:text-lg">
                    {category.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
