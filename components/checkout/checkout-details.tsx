import Image from "next/image";
import { FaPlus } from "react-icons/fa6";
import { IoIosArrowRoundForward } from "react-icons/io";

import AddressCard from "../cards/address-card";
import Button from "../button-old";
import VisaLogo from "@/public/images/visa.png";
import MasterLogo from "@/public/images/master.png";

function CheckoutDetails() {
  return (
    <div className="space-y-6">
      {/*user addresses */}
      <div className="space-y-3">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <h2 className="font-bold text-lg md:text-xl flex items-center gap-x-3">
            <span className="bg-primary size-5 flex-center text-white rounded-full font-medium text-xs md:text-sm">
              1
            </span>
            Shipping Address
          </h2>

          <button className="text-sm md:text-base cursor-pointer flex items-center gap-x-2 focus:outline-none font-semibold  text-blue-600 hover:text-blue-800">
            <FaPlus /> Add New Address
          </button>
        </div>
        {/*address */}
        <AddressCard />
      </div>

      {/*payment methods */}
      <div className="space-y-3">
        <h2 className="font-bold text-lg md:text-xl flex items-center gap-x-3">
          <span className="bg-primary size-5 flex-center text-white rounded-full font-medium text-xs md:text-sm">
            2
          </span>
          Payment Method
        </h2>

        <ul className="px-5 shadow-box rounded-2xl divide-y divide-border">
          <li className="py-4 flex items-center justify-between">
            <div className="flex gap-x-3 items-center">
              <input type="radio" className="accent-primary size-5" />
              <h3 className=" text-lg font-semibold">Card Payment</h3>
            </div>

            <div className="flex items-center gap-3">
              <Image src={VisaLogo} width={50} alt="visa" />
              <Image src={MasterLogo} width={50} alt="master" />
            </div>
          </li>
          <li className="py-4 ">
            <div className="flex gap-x-3 items-center">
              <input type="radio" className="accent-primary size-5" />
              <h3 className=" text-lg font-semibold">Bank Transfer</h3>
            </div>
          </li>
          <li className="py-4 ">
            <div className="flex gap-x-3 items-center">
              <input type="radio" className="accent-primary size-5" />
              <h3 className=" text-lg font-semibold">Cash on Delivery</h3>
            </div>
          </li>
        </ul>
      </div>

      <Button to="/checkout/success" size={"sm"} className="group">
        Place Order
        <IoIosArrowRoundForward className="text-white size-8 group-hover:-translate-x-1 duration-300 ease-in-out" />
      </Button>
    </div>
  );
}

export default CheckoutDetails;
