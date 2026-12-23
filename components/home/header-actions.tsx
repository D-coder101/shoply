import Link from "next/link";
import {
  HeartIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@heroicons/react/24/outline";

function HeaderActions() {
  return (
    <div className="flex items-center gap-4">
      <Link href="/">
        <HeartIcon className="size-6" />
      </Link>
      <Link href="/" className="relative">
        <ShoppingCartIcon className="size-6" />
        <span className="absolute -right-1 -top-1 text-[9px] bg-primary size-0 font-semibold p-1.75 flex-center text-white rounded-full">
          10
        </span>
      </Link>
      <Link href="/">
        <UserIcon className="size-6" />
      </Link>
    </div>
  );
}

export default HeaderActions;
