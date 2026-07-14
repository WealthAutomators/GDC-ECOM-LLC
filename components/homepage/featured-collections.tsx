"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { featuredCollections } from "@/data/homepage";
import { Container } from "@/components/ui/container";

export function FeaturedCollections() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="mb-12 text-center md:mb-16">
          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Featured Collections
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            Three ways to live with less clutter and more intention.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {featuredCollections.map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link href={collection.href} className="group block">
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                  <Image
                    src={collection.image}
                    alt={collection.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <h3 className="font-heading text-2xl font-semibold tracking-tight text-white md:text-3xl">
                      {collection.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/80">{collection.subtitle}</p>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
