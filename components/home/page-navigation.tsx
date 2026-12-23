import { pageNavLinks } from "@/lib/placeholder-data";
import Link from "next/link";

function PageNavigation() {
  return (
    <nav className="hidden md:block">
      <ul className="flex items-center justify-center gap-10">
        {pageNavLinks.map((link) => (
          <li key={link}>
            <Link
              href="/"
              className="capitalize hover:text-primary transition-colors"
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
