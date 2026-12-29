import PageHeader from "@/components/layout/page-header";
import WishlistItem from "@/components/wishlist/wishlist-item";

function Page() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="My Wishlist"
        description="Save items you love for later"
      />

      <div className="flex flex-col gap-2">
        {/*clear all btn */}
        <button className="cursor-pointer focus:outline-none w-fit self-end font-semibold  text-blue-600 hover:text-blue-800">
          Clear all
        </button>

        {/*items */}
        <ul className="grid gap-4">
          {Array.from({ length: 2 }, (_, i) => (
            <WishlistItem key={i} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Page;
