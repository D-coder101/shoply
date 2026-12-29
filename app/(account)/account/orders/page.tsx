import PageHeader from "@/components/layout/page-header";
import OrderFilters from "@/components/order/order-filters";
import OrderList from "@/components/order/order-list";

function Page() {
  return (
    <div className="space-y-6">
      <PageHeader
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
    </div>
  );
}

export default Page;
