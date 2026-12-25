import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface ICategory {
  name: string;
  imgSrc: StaticImageData;
}

function CategoryCard({ category }: { category: ICategory }) {
  const { imgSrc, name } = category;
  return (
    <li className="grid grid-cols-[repeat(auto-fit,minmax(100,1fr))] grid-rows-[1fr_auto] gap-2">
      <Link
        href={`/categories/${name}`}
        className="focus:outline-primary snap-start peer p-4 bg-gray-100 focus:shadow-xl hover:shadow-xl cursor-pointer duration-300 transition-all ease-in-out rounded-2xl"
      >
        <Image src={imgSrc} placeholder="blur" alt="bag" className="" />
      </Link>
      <p className="text-center line-clamp-1 peer-focus:text-primary font-semibold text-lg capitalize">
        {name}
      </p>
    </li>
  );
}

export default CategoryCard;
