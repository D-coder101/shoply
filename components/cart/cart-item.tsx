import Image from "next/image";
import Link from "next/link";
import { FaRegTrashAlt } from "react-icons/fa";

import UpdateQuantityButton from "../product/update-quantity-btn";
import { formatCurrency } from "@/lib/utils";
import airpod from "@/public/images/products/airpod.png";

function CartItem() {
  return (
    <li className="border border-border rounded-2xl p-4 flex items-center gap-6">
      {/*product image */}
      <Link
        href={"/"}
        className="size-24 p-2 flex-center rounded-2xl bg-gray-100"
      >
        <Image src={airpod} alt="airpod" className="" />
      </Link>
      <div className="flex flex-col flex-1 md:flex-row md:items-center justify-between">
        {/*section-1*/}
        <div className="md:space-y-1">
          {/*name */}
          <p className="font-medium">Airpods Pro 2</p>
          {/*price */}
          <p className="font-semibold text-lg">{formatCurrency(320000)}</p>
        </div>

        {/*section-2 */}
        <div className="flex justify-between">
          <UpdateQuantityButton size="sm" className="text-sm" />
          <button className="focus:outline-none md:hidden cursor-pointer text-lg text-gray-600  hover:text-primary focus:text-primary">
            <FaRegTrashAlt />
          </button>
        </div>

        {/*section-3 */}
        {/*price */}
        <div className="hidden md:flex items-center gap-x-4">
          <p className="font-semibold text-lg">{formatCurrency(320000)}</p>
          <button className="focus:outline-none cursor-pointer text-lg text-gray-600 focus:text-primary hover:text-primary">
            <FaRegTrashAlt />
          </button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
