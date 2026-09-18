"use client";

import { secondaryCollection, secondaryCollectionSlugs } from "@/data/homepage";
import { getProductsBySlugs } from "@/data/products";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";

export function SecondaryCollection() {
  const products = getProductsBySlugs(secondaryCollectionSlugs);

  return (
    <section className="bg-muted/40 py-16 md:py-24">
      <Container>
        <SectionHeading
          title={secondaryCollection.title}
          subtitle={secondaryCollection.description}
          viewMoreLink={secondaryCollection.ctaLink}
          viewMoreText={secondaryCollection.ctaText}
        />
        <Carousel slidesToShow={4} className="px-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
