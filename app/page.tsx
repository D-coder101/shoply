import Image from "next/image";

import ProductBannerCarousel from "@/components/home/product-banner-carousel";
import Section from "@/components/layout/section";
import headphone from "@/public/images/products/headphone.png";
import { categories, products } from "@/lib/placeholder-data";
import Link from "next/link";
import ProductCard from "@/components/cards/product-card";

export default function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 lg:px-8 pt-5 pb-20">
      {/*product banner carousel */}
      <ProductBannerCarousel />
      {/* shop by category */}
      <Section title="Shop by Category">
        <ul className="flex justify-between no-scrollbar overflow-x-scroll gap-5 md:gap-10 snap-x ">
          {categories.map(({ name, imgSrc }, i) => (
            <li
              className="grid grid-cols-[repeat(auto-fit,minmax(100,1fr))] grid-rows-[1fr_auto] gap-2"
              key={i}
            >
              <Link
                href={`/categories/${name}`}
                className="focus:outline-primary snap-start peer p-4 bg-gray-100 focus:shadow-xl hover:shadow-xl cursor-pointer duration-300 transition-all ease-in-out rounded-2xl"
              >
                <Image
                  src={imgSrc}
                  // width={150}
                  // height={100}
                  placeholder="blur"
                  alt="bag"
                  className=""
                />
              </Link>
              <p className="text-center line-clamp-1 peer-focus:text-primary font-semibold text-lg capitalize">
                {name}
              </p>
            </li>
          ))}
        </ul>
      </Section>
      {/*best sellers */}
      <Section title="Best sellers">
        <ul className="grid gap-5 md:gap-10 grid-cols-[repeat(auto-fit,minmax(150,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(230,1fr))]">
          {products.map((product, i) => (
            <ProductCard product={product} key={i} />
          ))}
        </ul>
      </Section>
    </section>
  );
}
