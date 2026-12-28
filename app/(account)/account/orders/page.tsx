import PageHeader from "@/components/layout/page-header";
import OrderFilters from "@/components/order/order-filters";
import OrderList from "@/components/order/order-list";

function Page() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 space-y-10 pb-20 min-h-screen">
      <PageHeader
        page="Orders"
        title="My Orders"
        description="Track and manage your  orders"
      />

      <div className="space-y-4">
        {/*filters*/}
        <OrderFilters />
        {/*orders */}
        {/* <Suspense fallback={<p>Loading orders...</p>}> */}
        <OrderList />
        {/* </Suspense> */}
      </div>
    </section>
  );
}

export default Page;
