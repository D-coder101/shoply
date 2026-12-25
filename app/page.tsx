import Image from "next/image";
import Link from "next/link";

import ProductBannerCarousel from "@/components/home/product-banner-carousel";
import Section from "@/components/layout/section";
import { categories, products } from "@/lib/placeholder-data";
import ProductCard from "@/components/cards/product-card";
import CategoryCard from "@/components/cards/category-card";

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 pb-20">
      {/*product banner carousel */}
      <ProductBannerCarousel />
      {/* shop by category */}
      <Section title="Shop by Category">
        <ul className="flex justify-between no-scrollbar overflow-x-scroll gap-5 md:gap-10 snap-x ">
          {categories.map((category, i) => (
            <CategoryCard category={category} key={i} />
          ))}
        </ul>
      </Section>
      {/*best sellers */}
      <Section title="Best sellers">
        <ul className="grid gap-5 md:gap-10 grid-cols-[repeat(auto-fit,minmax(150,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(230,1fr))]">
          {products.slice(0, 4).map((product, i) => (
            <ProductCard product={product} key={i} />
          ))}
        </ul>
      </Section>
    </section>
  );
}
