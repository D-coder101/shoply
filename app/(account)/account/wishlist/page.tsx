import PageHeader from "@/components/layout/page-header";
import WishlistItem from "@/components/wishlist/wishlist-item";

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20 min-h-screen">
      <PageHeader
        page="Wishlist"
        title="My Wishlist"
        description="Save items you love for later"
      />

      {/*items */}
      <ul>
        <WishlistItem />
      </ul>
    </section>
  );
}

export default Page;
