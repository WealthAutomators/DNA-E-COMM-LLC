"use client";

import Image from "next/image";
import Link from "next/link";
import { editorialShowcase, editorialShowcaseSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product/product-card";

export function EditorialShowcase() {
  const products = getProductsBySlugs(editorialShowcaseSlugs);

  return (
    <section className="bg-muted/50 py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
            <Image
              src={editorialShowcase.image}
              alt={editorialShowcase.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">{editorialShowcase.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl">{editorialShowcase.title}</h2>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">{editorialShowcase.description}</p>
            <Button asChild size="lg" className="mt-6 rounded-none">
              <Link href={editorialShowcase.ctaLink}>{editorialShowcase.ctaText}</Link>
            </Button>
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
