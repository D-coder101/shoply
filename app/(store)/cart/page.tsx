import PageHeader from "@/components/layout/page-header";
import CartItem from "@/components/cart/cart-item";
import OrderSummary from "@/components/order/order-summary";

export const metadata = {
  title: "Cart",
};

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20 min-h-screen">
      <PageHeader page="Cart" title="Your Cart" />

      <div className="grid grid-cols-1 lg:grid-cols-[70%_auto] gap-6">
        {/*cart items */}
        <ul className="flex flex-col gap-4">
          {Array.from({ length: 2 }, (_, i) => (
            <CartItem key={i} />
          ))}
        </ul>
        {/*order summary */}
        <OrderSummary />
      </div>
    </section>
  );
}

export default Page;

// Name: Barrister blessing eze
// Directed-by:
// Phone: 08102880574
