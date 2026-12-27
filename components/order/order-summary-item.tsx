import Image from "next/image";
import Link from "next/link";

import airpod from "@/public/images/products/airpod.png";
import { formatCurrency } from "@/lib/utils";

function OrderSummaryItem() {
  return (
    <li className="rounded-2xl flex items-center gap-4">
      {/*product image */}
      <Link
        href={"/"}
        className="size-15 p-2 flex-center rounded-2xl bg-gray-100"
      >
        <Image src={airpod} alt="airpod" className="" />
      </Link>

      <div className="">
        {/*name */}
        <p className="font-medium">Airpods Pro 2</p>
        {/*price */}
        <p className="font-semibold">{formatCurrency(320000)}</p>
      </div>
    </li>
  );
}

export default OrderSummaryItem;
