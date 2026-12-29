import Link from "next/link";
import { AiOutlineUser } from "react-icons/ai";
import { BsCart3 } from "react-icons/bs";
import { FiHeart } from "react-icons/fi";

function HeaderActions() {
  return (
    <div className="flex items-center gap-4 text-gray-700">
      <Link href="/account/wishlist" className="hover:text-primary">
        <FiHeart className="size-6" />
      </Link>
      <Link href="/cart" className="relative hover:text-primary">
        <BsCart3 className="size-6" />
        <span className="absolute -right-1 -top-1 text-[9px] bg-primary size-0 font-semibold p-1.75 flex-center text-white rounded-full">
          10
        </span>
      </Link>
      <Link href="/account/profile" className="hover:text-primary">
        <AiOutlineUser className="size-6" />
      </Link>
    </div>
  );
}

export default HeaderActions;
