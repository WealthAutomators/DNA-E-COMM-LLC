import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Heart, Home, ShoppingBag } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden border border-border">
            <Image src="/banners/about.jpg" alt={`About ${company.name}`} fill className="object-cover" sizes="50vw" />
          </div>
          <PageSection title="Our Approach">
            <p>
              DNA E-COMM LLC is a contemporary lifestyle retailer for people who want everyday things to
              feel a little more considered. We focus on products that are useful, well-designed, and
              comfortable to live with — from the kitchen table to the weekend bag.
            </p>
            <p className="mt-4">
              The assortment is built around modern living: home, dining, travel, workspace, and the
              small essentials that make a day easier. We don’t chase novelty. We look for quality you
              can feel in ordinary hours.
            </p>
            <p className="mt-4">
              We ship from {company.address.city}, {company.address.state}. Questions are welcome at{" "}
              <a href={`mailto:${company.email}`} className="text-accent underline-offset-4 hover:underline">
                {company.email}
              </a>
              .
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Home, title: "Everyday Living", desc: "Pieces meant for real rooms, not showrooms." },
            { icon: ShoppingBag, title: "Thoughtful Edit", desc: "A curated mix of home, travel, and daily utility." },
            { icon: Heart, title: "Comfort First", desc: "Design that feels welcoming, practical, and lasting." },
            { icon: Check, title: "Straightforward Care", desc: "Clear shipping, 30-day returns, and email support." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center bg-muted">
                <Icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What Customers Say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {testimonials.slice(0, 8).map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg" className="rounded-none">
            <Link href="/shop">Shop the Collection</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
