import Image from "next/image";
import Link from "next/link";

import airpod from "@/public/images/products/airpod.png";
import { formatCurrency } from "@/lib/utils";
import Button from "../button";
import { IoIosArrowRoundForward } from "react-icons/io";
import { VscHeartFilled } from "react-icons/vsc";

function WishlistItem() {
  return (
    <li className="border border-border rounded-2xl p-4 flex gap-6">
      {/*product image */}
      <Link
        href={"/"}
        className="size-24 p-2 flex-center rounded-2xl bg-gray-100"
      >
        <Image src={airpod} alt="airpod" className="" />
      </Link>

      <div className="flex-1 flex justify-between items-center">
        {/*section-1*/}
        <div className="md:space-y-1">
          {/*name */}
          <p className="font-medium">Airpods Pro 2</p>
          {/*price */}
          <p className="font-semibold text-lg">{formatCurrency(320000)}</p>
        </div>

        {/*section-1*/}
        <div className="flex items-center gap-x-4">
          <VscHeartFilled className="size-6 text-red-500" />
          <Button size={"sm"} className="group">
            Add to Cart
          </Button>
        </div>
      </div>
    </li>
  );
}

export default WishlistItem;
