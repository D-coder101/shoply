import CategoryCard from "@/components/cards/category-card";
import PageHeader from "@/components/layout/page-header";
import { categories } from "@/lib/placeholder-data";

function Page() {
  return (
    <section className="mx-auto h-screen max-w-7xl px-4 pt-5 space-y-10 pb-20">
      <PageHeader
        page="Categories"
        title="Shop By Category"
        description="Choose a category to see its products"
      />

      {/*all categories listing */}
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
        {categories.map((category, i) => (
          <CategoryCard category={category} showNumProduct key={i} />
        ))}
      </ul>
    </section>
  );
}

export default Page;
