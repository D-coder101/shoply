import { formatCurrency } from "@/lib/utils";
import Button from "../button-old";
import { IoIosArrowRoundForward } from "react-icons/io";
import Link from "next/link";

function OrderSummary({
  children,
  showBtns = true,
}: {
  children?: React.ReactNode;
  showBtns?: boolean;
}) {
  return (
    <div className="border-border border h-fit rounded-2xl p-4 flex flex-col gap-6">
      <h2 className="font-bold text-xl capitalize">order summary</h2>

      {/*contents */}
      <div className="pb-4 border-b border-border">{children}</div>

      <ul className="pb-2 border-b border-border space-y-2">
        <li className="flex items-center justify-between text-lg font-medium">
          <p className="text-gray-700">Subtotal</p>
          <p className="">{formatCurrency(320000)}</p>
        </li>
        <li className="flex items-center justify-between text-lg font-medium">
          <p className="text-gray-700">Shipping</p>
          <p className="">{formatCurrency(0)}</p>
        </li>
      </ul>

      <p className="flex items-center text-lg font-semibold justify-between">
        <span>Total</span>
        <span className="font-bold">{formatCurrency(320000)}</span>
      </p>

      {showBtns && (
        <div className="flex flex-col gap-2">
          <Button to="/checkout" size={"sm"} className="group">
            Proceed to Checkout
            <IoIosArrowRoundForward className="text-white size-8 group-hover:-translate-x-1 duration-300 ease-in-out" />
          </Button>
          <Link
            href={"/shop"}
            className="focus:outline-none focus:text-primary cursor-pointer hover:text-primary group flex items-center justify-center gap-x-2 font-semibold"
          >
            <IoIosArrowRoundForward className="size-8 rotate-180 group-hover:translate-x-1 duration-300 ease-in-out" />
            Continue Shopping
          </Link>
        </div>
      )}
    </div>
  );
}

export default OrderSummary;
