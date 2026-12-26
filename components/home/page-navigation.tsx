"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { pageNavLinks } from "@/lib/placeholder-data";

function PageNavigation() {
  const pathname = usePathname();

  if (pathname !== "/") return;

  return (
    <nav className="hidden md:block">
      <ul className="flex items-center justify-center gap-10">
        {pageNavLinks.map(({ label, path }) => (
          <li key={label} className="relative ">
            <Link
              href={`${path}`}
              className={`capitalize focus:outline-none before:w-0 before:h-1 transition-all  before:rounded-t-full before:transition-all before:duration-300 before:bg-primary before:absolute before:bottom-0 before:translate-y-1 
                ${pathname === path ? "before:w-full text-primary" : "hover:before:w-full hover:text-primary"}
                `}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default PageNavigation;
