"use client";

import Image from "next/image";
import { VscHeart, VscHeartFilled } from "react-icons/vsc";

import Button from "../button";
import { Product } from "@/lib/types";
import { useState } from "react";
import { formatCurrency } from "@/lib/utils";
import { MdAddShoppingCart } from "react-icons/md";
import { FaStar } from "react-icons/fa6";

function ProductCard({
  product,
  showCartBtn,
}: {
  product: Product;
  showCartBtn?: boolean;
}) {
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
            <VscHeart className="size-6 text-secondary-text" />
          ) : (
            <VscHeartFilled className="size-6 text-red-500" />
          )}
        </span>
      </div>
      {/*content */}
      <div className="space-y-1">
        <div>
          {/*name */}
          <p className="font-medium line-clamp-1">{name}</p>
          {/*price */}
          <p className="font-semibold text-lg">{formatCurrency(price)}</p>
        </div>
        {/*ratings */}
        <p className=" flex items-center text-secondary-text font-medium gap-1 text-sm">
          <span>
            <FaStar className="size-4 text-yellow-400" />
          </span>{" "}
          {rating} <span>({reviewCount})</span>
        </p>
      </div>
      {/*add to cart btn*/}
      {showCartBtn && (
        <Button className="w-full">
          Add to Cart <MdAddShoppingCart size={20} />
        </Button>
      )}
    </li>
  );
}

export default ProductCard;
