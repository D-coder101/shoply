import AccountSideNav from "@/components/account/account-sidenav";
import PageHeader from "@/components/layout/page-header";

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className=" px-4 pt-5 mx-auto space-y-10 h-screen max-w-7xl">
      <PageHeader page="My Account" showOnlyLink={false} />

      <div className="grid grid-cols-1 md:grid-cols-[16rem_1fr] gap-8">
        <AccountSideNav />

        <div className="">{children}</div>
      </div>
    </section>
  );
}
