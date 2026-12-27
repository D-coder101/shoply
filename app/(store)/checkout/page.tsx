import PageHeader from "@/components/layout/page-header";
import OrderSummary from "@/components/order/order-summary";
import OrderSummaryItem from "@/components/order/order-summary-item";
import CheckoutDetails from "@/components/checkout/checkout-details";

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20 min-h-screen">
      <PageHeader page="Checkout" title="Checkout" />

      <div className="grid grid-cols-1 lg:grid-cols-[70%_auto] gap-6">
        {/*address and payment methods */}
        <CheckoutDetails />

        {/*order summary */}
        <OrderSummary showBtns={false}>
          <ul className="space-y-3">
            {Array.from({ length: 2 }, (_, i) => (
              <OrderSummaryItem key={i} />
            ))}
          </ul>
        </OrderSummary>
      </div>
    </section>
  );
}

export default Page;
