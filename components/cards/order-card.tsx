import airpod from "@/public/images/products/airpod.png";
import shoe from "@/public/images/products/shoe.png";
import Image from "next/image";
import Button from "../button-old";
import { formatCurrency } from "@/lib/utils";

function OrderCard() {
  return (
    <li className="border border-border rounded-2xl p-4 grid gap-4 grid-cols-1 md:grid-cols-2  items-center">
      <div className="space-y-4">
        {/* id*/}
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold">#ORD-2026001</h3>
            <p className="text-sm font-medium text-gray-600">
              Placed on Jun 14, 2025
            </p>
          </div>

          <p className="rounded-full py-0.5 text-xs md:text-sm px-3 bg-green-100 gap-1 font-semibold flex-center text-green-800">
            <span className="rounded-full size-1 bg-green-800" /> Delivered
          </p>
        </div>
        <div className="flex items-center justify-between">
          {/*image */}
          <div className="flex gap-4">
            <div className="size-20 p-2 relative bg-gray-200   rounded-2xl flex-center">
              <Image src={shoe} placeholder="blur" alt="shoe" className="" />
            </div>
            <div className="size-20 p-2 relative bg-gray-200   rounded-2xl flex-center">
              <Image
                src={airpod}
                placeholder="blur"
                alt="airpod"
                className=""
              />
            </div>
          </div>
          {/*price */}
          <p className="font-semibold text-lg">{formatCurrency(320000)}</p>
        </div>
      </div>
      {/*btn actions */}
      <div className="flex justify-end gap-4">
        <Button variant={"primary_outline"} size={"md"}>
          View Details
        </Button>
        <Button size={"md"}>Track Order</Button>
      </div>
    </li>
  );
}

export default OrderCard;
