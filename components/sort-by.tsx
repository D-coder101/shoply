"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React from "react";

interface options {
  value: string;
  label: string;
}
type selectProps = {
  options: options[];
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
};

type optionsProps = {
  options: options[];
};

function SortBy({ options }: optionsProps) {
  // const [searchParams, setSearchParams] = useSearchParams();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathName = usePathname();

  const currentSort = searchParams.get("sortBy") || "popular";

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams);
    params.set("sortBy", e.target.value);

    router.replace(`${pathName}?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex items-center">
      <span className="hidden md:inline-block">Sort by:</span>&nbsp;
      <Select value={currentSort} options={options} onChange={handleChange} />
    </div>
  );
}
export default SortBy;

function Select({ options, value, onChange }: selectProps) {
  return (
    <select
      value={value}
      className="focus:outline-primary flex-1 border border-border rounded-xl px-3 py-2 cursor-pointer bg-white font-medium"
      onChange={onChange}
    >
      {options.map((option) => (
        <option
          value={option.value}
          key={option.value}
          className="cursor-pointer"
        >
          {option.label}
        </option>
      ))}
    </select>
  );
}
