"use client";

import Image from "next/image";
import Link from "next/link";
import { lifestyleTiles } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

export function CategoryCarousel() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="mb-10 max-w-xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">Shop by Lifestyle</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">How you live, not just what you buy.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-5">
          {lifestyleTiles.map((tile, index) => (
            <Link
              key={tile.title}
              href={tile.href}
              className={cn(
                "group relative min-h-[240px] overflow-hidden bg-muted",
                tile.span === "large" && "md:min-h-[420px] lg:col-span-2 lg:row-span-2"
              )}
            >
              <Image
                src={tile.image}
                alt={tile.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={tile.span === "large" ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
                priority={index < 2}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/75 via-primary/15 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <h3 className="font-display text-2xl text-primary-foreground md:text-3xl">{tile.title}</h3>
                <p className="mt-1 text-sm text-primary-foreground/80">{tile.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
