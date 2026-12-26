import PageHeader from "@/components/layout/page-header";
import ProductDetail from "@/components/product/product-detail";
import ProductGallery from "@/components/product/product-gallery";
import ProductInformation from "@/components/product/product-information";

function Page() {
  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 pt-5 space-y-10 pb-20">
      <PageHeader page="Product" showOnlyLink={false} />
      <div className="grid grid-cols-1 lg:grid-cols-[55%_auto] gap-10">
        {/*product gallery */}
        <ProductGallery />
        {/*product detail */}
        <ProductDetail />
      </div>
      <ProductInformation />
    </section>
  );
}

export default Page;
