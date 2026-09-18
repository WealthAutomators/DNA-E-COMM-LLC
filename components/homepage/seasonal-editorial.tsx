import Image from "next/image";
import Link from "next/link";
import { seasonalFeature } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SeasonalEditorial() {
  return (
    <section className="relative min-h-[520px] overflow-hidden md:min-h-[640px]">
      <Image
        src={seasonalFeature.image}
        alt={seasonalFeature.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-primary/45" />
      <div className="relative mx-auto flex min-h-[520px] max-w-[1400px] items-end px-4 py-16 sm:px-6 md:min-h-[640px] md:py-24 lg:px-8">
        <div className="max-w-xl text-primary-foreground">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-primary-foreground/80">
            {seasonalFeature.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-5xl">{seasonalFeature.title}</h2>
          <p className="mt-4 text-base leading-relaxed text-primary-foreground/85">{seasonalFeature.description}</p>
          <Button asChild size="lg" className="mt-8 rounded-none bg-card text-foreground hover:bg-accent hover:text-accent-foreground">
            <Link href={seasonalFeature.ctaLink}>{seasonalFeature.ctaText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
