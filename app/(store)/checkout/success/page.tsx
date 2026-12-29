import { IoIosArrowRoundForward } from "react-icons/io";
import { IoCheckmarkCircleOutline } from "react-icons/io5";

import Button from "@/components/button-old";

function Page() {
  return (
    <section className="relative min-h-screen">
      <div className="absolute left-1/2 -translate-x-1/2 top-1/5  rounded-2xl shadow-box p-5 md:p-10 text-center flex flex-col items-center gap-4 w-9/10 lg:w-3/10">
        <IoCheckmarkCircleOutline size={80} className="text-green-600" />
        <h3 className="font-semibold text-xl md:text-2xl">
          Order Placed Successfully!
        </h3>
        <div className="text-sm md:text-base">
          <p>
            Your order <strong>#ORD-2026001 has been placed. </strong>
          </p>
          <p>You&apos;ll receive a confirmation email soon</p>
        </div>
        <Button to="/shop" size={"sm"} className="group">
          Continue Shopping
          <IoIosArrowRoundForward className="text-white size-8 group-hover:-translate-x-1 duration-300 ease-in-out" />
        </Button>
      </div>
    </section>
  );
}

export default Page;
