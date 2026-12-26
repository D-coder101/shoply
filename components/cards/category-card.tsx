import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface ICategory {
  name: string;
  imgSrc: StaticImageData;
  numProduct?: number;
}

function CategoryCard({
  category,
  showNumProduct = false,
}: {
  category: ICategory;
  showNumProduct?: boolean;
}) {
  const { imgSrc, name, numProduct } = category;
  return (
    <li className="space-y-2">
      <Link
        href={`/shop/${name}`}
        className="focus:outline-primary block size-20 md:size-30 lg:size-40 relative snap-start peer p-4 bg-gray-100 focus:shadow-xl hover:shadow-xl cursor-pointer duration-300 transition-all ease-in-out rounded-2xl"
      >
        <Image src={imgSrc} placeholder="blur" fill alt={name} />
      </Link>
      <p className="text-center line-clamp-1 peer-focus:text-primary font-semibold text-sm md:text-base lg:text-lg capitalize">
        {name}
      </p>
      {showNumProduct && (
        <p className="text-center line-clamp-1 font-medium text-secondary-text text-sm">
          {numProduct} products
        </p>
      )}
    </li>
  );
}

export default CategoryCard;

// <li className="grid grid-cols-[repeat(auto-fit,minmax(100,1fr))] grid-rows-[1fr_auto] gap-2">
//   <Link
//     href={`/shop/${name}`}
//     className="focus:outline-primary snap-start peer p-4 bg-gray-100 focus:shadow-xl hover:shadow-xl cursor-pointer duration-300 transition-all ease-in-out rounded-2xl"
//   >
//     <Image src={imgSrc} placeholder="blur" alt="bag" className="" />
//   </Link>
//   <p className="text-center line-clamp-1 peer-focus:text-primary font-semibold text-lg capitalize">
//     {name}
//   </p>
// </li>
