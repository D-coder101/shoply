import Link from "next/link";
import { IoIosArrowForward } from "react-icons/io";

interface IPageHeader {
  page?: string;
  title?: string;
  description?: string;
  showOnlyLink?: boolean;
}

function PageHeader({
  page,
  title,
  description,
  showOnlyLink = true,
}: IPageHeader) {
  return (
    <div className="space-y-3">
      {page && (
        <ul className="flex items-center gap-1.5 font-medium text-secondary-text">
          <Link href={"/"} className="hover:text-primary/50">
            Home
          </Link>
          <IoIosArrowForward />
          <li className=" text-primary">{page}</li>
        </ul>
      )}
      {showOnlyLink && (
        <div>
          <p className="text-2xl md:not-last-of-type:text-3xl font-bold">
            {title}
          </p>
          {description && (
            <p className="font-medium text-secondary-text text-sm md:text-base">
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default PageHeader;
