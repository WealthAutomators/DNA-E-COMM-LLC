import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";
import { Container } from "@/components/ui/container";

export const metadata = {
  title: "Categories",
};

export default function CategoriesPage() {
  return (
    <Container className="py-8 md:py-12">
      <h1 className="font-display text-3xl tracking-tight md:text-5xl">Collections</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Shop DNA E-COMM LLC by the way you live — home, kitchen, travel, workspace, and everyday essentials.
      </p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group overflow-hidden border border-border bg-card transition-colors hover:border-foreground/20"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-muted">
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-5">
              <h2 className="font-display text-lg group-hover:text-accent">{category.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
              <p className="mt-2 text-xs text-muted-foreground">{category.productCount} products</p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
