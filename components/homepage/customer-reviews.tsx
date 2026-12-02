import { testimonials } from "@/data/testimonials";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function CustomerReviews() {
  const featured = testimonials.slice(0, 6);

  return (
    <section className="bg-muted/40 py-20 md:py-28">
      <Container>
        <div className="mb-12 text-center md:mb-16">
          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Customer Reviews
          </h2>
          <p className="mx-auto mt-3 max-w-md text-muted-foreground">
            What customers say about the products they use every day.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((t) => (
            <div key={t.id} className="bg-white p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-xs font-semibold text-foreground">
                  {initials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-medium">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
              <div className="mt-4">
                <StarRating rating={t.rating} showCount={false} size="sm" />
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.text}&rdquo;
              </p>
              <span className="mt-5 inline-block text-[11px] font-medium uppercase tracking-wider text-secondary">
                Verified Purchase
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
