import { pageNavLinks } from "@/lib/placeholder-data";
import Link from "next/link";

function PageNavigation() {
  return (
    <nav className="hidden md:block">
      <ul className="flex items-center justify-center gap-10">
        {pageNavLinks.map((link) => (
          <li key={link} className="relative">
            <Link
              href="/"
              className="capitalize before:w-0 before:h-0.5 transition-all hover:text-primary before:rounded-full before:transition-all before:duration-300 before:bg-primary before:absolute before:bottom-0 before:translate-y-1 hover:before:w-full"
            >
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default PageNavigation;
