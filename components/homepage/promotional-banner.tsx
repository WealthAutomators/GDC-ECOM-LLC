import Image from "next/image";
import Link from "next/link";
import { lifestyleBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative min-h-[60vh] overflow-hidden md:min-h-[70vh]">
      <Image
        src={lifestyleBanner.image}
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative flex min-h-[60vh] items-center justify-center px-4 py-20 text-center md:min-h-[70vh]">
        <div className="max-w-2xl">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">
            {lifestyleBanner.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            {lifestyleBanner.description}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 bg-white text-foreground hover:bg-secondary hover:text-white"
          >
            <Link href={lifestyleBanner.buttonLink}>{lifestyleBanner.buttonText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
