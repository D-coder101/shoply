"use client";
import Image from "next/image";
import { HeartIcon as HeartOutlineIcon } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { StarIcon } from "@heroicons/react/16/solid";

import Button from "../button";
import { Product } from "@/lib/types";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";

function ProductCard({ product }: { product: Product }) {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => setIsLiked((curr) => !curr);

  const { image, name, price, rating, slug, reviewCount } = product;

  return (
    <li className="grid grid-cols-1 grid-rows-[auto_1fr_auto] gap-3">
      {/*image */}
      <div className="relative aspect-video w-full p-4 flex-center bg-gray-100 duration-300 rounded-2xl">
        <Image
          src={image}
          //   fill
          width={150}
          height={100}
          alt="bag"
          className="object-contain max-h-full"
        />

        {/*add to wishlist icon */}
        <span
          onClick={handleLike}
          className="cursor-pointer absolute right-2 top-2"
        >
          {!isLiked ? (
            <HeartOutlineIcon className="size-6 text-secondary-text" />
          ) : (
            <HeartSolidIcon className="size-6 text-red-500" />
          )}
        </span>
      </div>
      {/*content */}
      <div className="space-y-1">
        <div>
          {/*name */}
          <p className="font-semibold text-lg line-clamp-1">{name}</p>
          {/*price */}
          <p className="font-medium">{formatCurrency(price)}</p>
        </div>
        {/*ratings */}
        <p className=" flex items-center font-medium gap-1 text-sm">
          <span>
            <StarIcon className="size-4 text-yellow-400" />
          </span>{" "}
          {rating} <span className="text-secondary-text">({reviewCount})</span>
        </p>
      </div>
      {/*add to cart btn*/}
      <Button className="w-full">Add to Cart</Button>
    </li>
  );
}

export default ProductCard;
