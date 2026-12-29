import { formatCurrency } from "@/lib/utils";
import { FaStar } from "react-icons/fa6";
import Button from "../button-old";
import UpdateQuantityButton from "./update-quantity-btn";

function ProductDetail() {
  return (
    <div className="flex flex-col gap-6 rounded-2xl">
      {/*name */}
      <h1 className="text-3xl md:text-4xl font-bold">Apple Watch Series 10</h1>
      {/*ratings */}
      <p className=" flex items-center text-secondary-text font-semibold gap-2 text-lg">
        <FaStar className="size-6 text-yellow-400" />
        <span className="text-black">4.8</span>
        <span>(760 reviews)</span>
      </p>
      {/*price */}
      <h1 className="font-semibold flex items-center space-x-3">
        <span className="text-3xl md:text-4xl">{formatCurrency(540000)}</span>
        <s className="text-secondary-text text-lg">{formatCurrency(620000)}</s>
        <span className="rounded-full py-0.5 text-sm md:text-base px-3 bg-primary text-white">
          -13%
        </span>
      </h1>
      {/*description */}
      <p className="text-lg text-gray-600 font-medium">
        Smarter. Faster. More powerful. The Apple Watch Series 20 is designed to
        keep you connected, healthy and productive.
      </p>
      {/*buttons */}
      <div className="space-y-6">
        <div className="flex gap-8">
          <UpdateQuantityButton />
          <Button size={"md"} className="flex-1">
            Add to Cart
          </Button>
        </div>
        <Button variant={"primary_outline"} size={"md"} className="w-full">
          Add to Cart
        </Button>
      </div>
    </div>
  );
}

export default ProductDetail;
