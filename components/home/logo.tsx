import Image from "next/image";
import Link from "next/link";
import logo from "@/public/shoply-logo.png";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 focus:outline-none">
      <Image
        src={logo}
        height="40"
        // quality={100}
        width="40"
        alt="Shoply logo"
      />
      <span className="text-3xl font-bold">Shoply</span>
    </Link>
  );
}

export default Logo;
