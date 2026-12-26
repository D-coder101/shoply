// import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { IoIosArrowRoundForward } from "react-icons/io";

interface ISection {
  title: string;
  children: React.ReactNode;
  linkPath: string;
}

function Section({ children, title, linkPath }: ISection) {
  return (
    <section className="py-10 grid gap-5">
      {/* header */}
      <div className="flex items-center justify-between">
        <p className="text-xl md:text-2xl font-bold">{title}</p>
        <Link
          href={`/${linkPath}`}
          className="font-semibold hover:underline underline-offset-4 text-blue-600 hover:text-blue-800 group flex items-center gap-1"
        >
          View all{" "}
          <IoIosArrowRoundForward className="size-8 group-hover:-translate-x-1 duration-300 ease-in-out" />
        </Link>
      </div>
      {/*content */}
      {children}
    </section>
  );
}

export default Section;
