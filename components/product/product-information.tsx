"use client";

import { benefits, productTabs } from "@/lib/placeholder-data";
import { useState } from "react";
import ProductDescription from "./product-description";
import ProductSpecification from "./product-specification";
import ProductReview from "./product-review";

type tab = "desc" | "spec" | "review";

function ProductInformation() {
  const [currTab, setCurrTab] = useState<tab>("desc");

  return (
    <div>
      {/*benefits */}
      <ul className="grid grid-cols-3 mb-4 gap-2 md:gap-6 lg:gap-10 border-b pb-8 border-gray-300">
        {benefits.map(({ icon, text, title }) => {
          const Icon = icon;
          return (
            <li
              key={text}
              className="rounded-xl py-2 px-4 bg-gray-100 md:bg-white flex items-center gap-x-3"
            >
              <span className="bg-gray-100 hidden md:flex rounded-full text-xl md:text-2xl size-10 md:size-12 flex-center">
                <Icon />
              </span>
              <div className="text-center md:text-start">
                <p className="text-xs md:text-sm lg:text-lg font-semibold">
                  {title}
                </p>
                <p className="font-medium text-gray-600 text-sm md:text-base">
                  {text}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
      {/*details Tabs */}
      <div>
        {/*details */}
        <ul className="flex justify-center md:justify-start font-semibold text-sm md:text-base lg:text-xl capitalize">
          {productTabs.map(({ label, value }) => (
            <li
              key={value}
              onClick={() => setCurrTab(value as tab)}
              className={`py-2 cursor-pointer px-4 hover:bg-primary/10 rounded-t-lg  ${value === currTab ? "border-b-3 border-primary" : "text-gray-600"}`}
            >
              {label}
            </li>
          ))}
        </ul>
        {/*selected tab content */}
        {currTab === "desc" && <ProductDescription />}
        {currTab === "spec" && <ProductSpecification />}
        {currTab === "review" && <ProductReview />}
      </div>
    </div>
  );
}

export default ProductInformation;
