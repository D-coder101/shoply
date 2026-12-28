"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

const tabs = ["all", "processing", "shipped", "delivered", "cancelled"];

function OrderFilters() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const activeFilter = searchParams.get("status") ?? "all";

  const handleFilter = (filter: string) => {
    const params = new URLSearchParams(searchParams);
    params.set("status", filter);
    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex border-border border-b  snap-x  no-scrollbar overflow-x-scroll">
      {tabs.map((tab) => (
        <Button
          key={tab}
          filter={tab}
          activeFilter={activeFilter}
          handleFilter={handleFilter}
        >
          {tab}
        </Button>
      ))}
    </div>
  );
}
export default OrderFilters;

interface ButtonProps {
  filter: string;
  handleFilter: (filter: string) => void;
  activeFilter: string;
  children: React.ReactNode;
}

function Button({ filter, handleFilter, activeFilter, children }: ButtonProps) {
  const isActiveStyle =
    "before:w-full text-primary before:h-1 transition-colors  before:rounded-t-full before:transition-all before:duration-300 before:bg-primary before:absolute before:bottom-0";

  return (
    <button
      className={`relative px-5 snap-start py-2 cursor-pointer capitalize font-semibold flex items-center justify-center transition-all duration-200 ease-in-out ${
        filter === activeFilter
          ? isActiveStyle
          : "text-gray-500 hover:text-gray-700"
      }`}
      onClick={() => handleFilter(filter)}
    >
      {children}
    </button>
  );
}
