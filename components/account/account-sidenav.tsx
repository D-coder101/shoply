"use client";

import { accountNavlinks } from "@/lib/placeholder-data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BiLogOut } from "react-icons/bi";

function AccountSideNav() {
  const pathname = usePathname();

  return (
    <nav className="border border-border rounded-2xl p-2 hidden md:block">
      <ul className="space-y-2">
        {accountNavlinks.map(({ name, icon, href }) => {
          const Icon = icon;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`relative flex rounded-xl font-medium px-3 py-3 text-gray-600 items-center gap-2.5 capitalize ${pathname === href ? "text-primary bg-primary/10" : "hover:bg-primary/5"}`}
              >
                <Icon className="text-2xl" />
                {name}
              </Link>
            </li>
          );
        })}
        <li className="py-3 gap-2.5 flex items-center cursor-pointer px-3 font-medium text-red-600 hover:bg-red-200 rounded-xl">
          <BiLogOut className="text-2xl" />
          Signout
          {/* <SignOutButton /> */}
        </li>
      </ul>
    </nav>
  );
}

export default AccountSideNav;
