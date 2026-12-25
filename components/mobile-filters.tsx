"use client";
import { useCallback, useEffect, useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import ProductFilters from "./product-filters";
import Button from "./button";

function MobileFilters({ children }: { children?: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const closeFilter = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }

    // Cleanup on unmount
    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeFilter();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeFilter]);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="font-medium md:hidden bg-white focus:outline-primary flex justify-center gap-1 items-center border-border border rounded-xl px-3 py-2"
      >
        <IoMenu className="text-2xl" />
        Filters
      </button>

      {/* <SideNav isOpen={isOpen} onClose={closeSideNav} user={user} /> */}
      {/* <div>{children}</div> */}

      {/* Sidenav */}
      <div
        className={`fixed top-0 left-0 md:hidden overflow-y-scroll  h-screen w-screen z-30 bg-white transition-transform transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center bg-white border-b border-b-border justify-between font-bold px-5 py-5 sticky top-0 left-0 right-0">
          <p className="text-xl">Filters</p>
          <button onClick={closeFilter} className="focus:outline-none text-2xl">
            <IoClose />
          </button>
        </div>

        <ProductFilters showHeader={false} />

        {/*reset and apply buttons */}
        <div className="sticky bg-white p-4 gap-4 grid border-t border-t-border grid-cols-2 bottom-0 left-0 right-0">
          <Button size={"md"} variant={"secondary"}>
            Reset
          </Button>
          <Button size={"md"}>Apply</Button>
        </div>
      </div>
    </>
  );
}

export default MobileFilters;
