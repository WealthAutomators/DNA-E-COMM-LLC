import Link from "next/link";
import Image from "next/image";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function PromotionalBanner() {
  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[380px] md:min-h-[440px]">
        <Image
          src={promotionalBanner.image}
          alt={promotionalBanner.title}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/60" />
        <div className="relative mx-auto flex min-h-[380px] max-w-[1400px] items-center px-4 py-16 sm:px-6 md:min-h-[440px] lg:px-8">
          <div className="max-w-xl text-primary-foreground">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-primary-foreground/75">Limited edit</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">{promotionalBanner.title}</h2>
            <p className="mt-4 leading-relaxed text-primary-foreground/85">{promotionalBanner.description}</p>
            <Button asChild size="lg" className="mt-8 rounded-none bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href={promotionalBanner.buttonLink}>{promotionalBanner.buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
