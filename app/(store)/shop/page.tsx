import ProductCard from "@/components/cards/product-card";
import PageHeader from "@/components/layout/page-header";
import MobileFilters from "@/components/mobile-filters";
import ProductFilters from "@/components/product-filters";
import SortBy from "@/components/sort-by";
import { products } from "@/lib/placeholder-data";

// interface PageProps {
//   searchParams: Promise<Record<string, string | string[] | undefined>>;
// }

export const metadata = {
  title: "Shop",
};

// export function sortProducts(products: Product[], sort: string) {
//   const list = [...products]; // copy, so the original order isn't changed

//   switch (sort) {
//     case "new":
//       return list.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
//     case "price-asc":
//       return list.sort((a, b) => a.price - b.price);
//     case "price-desc":
//       return list.sort((a, b) => b.price - a.price);
//     default: // "popular"
//       return list.sort((a, b) => b.sales - a.sales);
//   }
// }

function Page() {
  //  //filter
  //   const { category, sortBy } = await searchParams; // const filter = searchParams.category ?? "all";
  //   const filter = (Array.isArray(category) ? category[0] : category) ?? "all";

  //   //sortBy
  //   const sort = (Array.isArray(sortBy) ? sortBy[0] : sortBy) ?? "new";

  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20">
      <PageHeader
        page="Shop"
        title="Shop All Products"
        description="Discover our wide range of products"
      />
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[17rem_1fr]">
        {/*filter */}
        <div className="top-0 md:sticky hidden md:block shadow-box rounded-xl bg-white">
          {/*desktop product filters */}
          <ProductFilters />
        </div>
        <div className="space-y-4">
          <div className="flex gap-2 justify-end">
            {/*mobile filters */}
            <MobileFilters />
            <div className="flex-1 md:flex-none">
              {/*sort by */}
              {/* <Suspense 
                fallback={
                  <div className="h-10.5 w-full animate-pulse rounded-xl bg-gray-100 md:w-52" />
                }
              > */}
              <SortBy
                options={[
                  { value: "popular", label: "Most Popular" },
                  { value: "new", label: "Newest" },
                  { value: "price-asc", label: "Least Expensive" },
                  { value: "price-desc", label: "Most Expensive" },
                ]}
              />
              {/* </Suspense> */}
            </div>
          </div>
          {/*products */}
          <ul className="grid gap-5 md:gap-10 grid-cols-[repeat(auto-fit,minmax(150px,1fr))] lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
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
