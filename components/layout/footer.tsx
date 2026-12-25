import Link from "next/link";
import { FiFacebook, FiInstagram, FiYoutube } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";

import Logo from "../home/logo";
import { pageNavLinks, socials } from "@/lib/placeholder-data";

const year = new Date().getFullYear();

function Footer() {
  return (
    <footer className="bg-stone-800 px-4 lg:px-8 py-20">
      <div className="mx-auto max-w-7xl grid gap-10 text-white ">
        <div className="flex flex-col md:flex-row justify-between pb-10 border-b-2 border-stone-600 gap-20">
          <div className="grid gap-8 md:w-1/2">
            <div className="flex justify-center md:justify-start">
              <Logo />
            </div>
            <p className="text-white/70 text-center md:text-start">
              FeatherDev is a React component library that provides a set of
              pre-built UI components for building modern web applications.
              Trusted by over 10,000 companies worldwide.
            </p>
            {/*socials */}
            <div className="gap-3 justify-center text-center md:text-start md:justify-start grid">
              <p className="uppercase font-medium">join us on</p>
              <div className="flex gap-2">
                {socials.map(({ icon, link }, i) => {
                  const Icon = icon;
                  return (
                    <Link
                      href={link}
                      key={i}
                      className="bg-stone-700 hover:text-primary hover:bg-stone-600 transition-colors duration-200 ease-in-out rounded-full size-10 text-xl flex-center"
                    >
                      <Icon />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
          {/*links */}
          <ul className="flex flex-col gap-5 items-center">
            {pageNavLinks.map(({ label, path }) => (
              <li key={label}>
                <Link
                  href={`${path}`}
                  className="capitalize hover:text-primary transition-colors"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-center text-stone-500">
          © {year} Shoply. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
