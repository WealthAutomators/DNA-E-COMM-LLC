"use client";

import Image from "next/image";
import Link from "next/link";
import { homeLivingFeature, homeLivingSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";

export function HomeLivingFeature() {
  const products = getProductsBySlugs(homeLivingSlugs);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{homeLivingFeature.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">{homeLivingFeature.title}</h2>
            <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">{homeLivingFeature.description}</p>
            <Button asChild size="lg" variant="outline" className="mt-6 rounded-none">
              <Link href={homeLivingFeature.ctaLink}>{homeLivingFeature.ctaText}</Link>
            </Button>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={homeLivingFeature.image}
              alt={homeLivingFeature.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
