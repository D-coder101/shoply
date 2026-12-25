import ProductCard from "@/components/cards/product-card";
import PageHeader from "@/components/layout/page-header";
import ProductFilters from "@/components/product-filters";
import { products } from "@/lib/placeholder-data";

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20">
      <PageHeader />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[17rem_1fr]">
        {/*filter */}
        <div className="top-0 h-fit md:sticky hidden md:block">
          <ProductFilters />
        </div>
        {/*content */}
        <div className="">
          <ul className="grid gap-5 md:gap-10 grid-cols-[repeat(auto-fit,minmax(150,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(200,1fr))]">
            {products.map((product, i) => (
              <ProductCard product={product} key={i} showCartBtn />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Page;
