import Image from "next/image";

import watch from "@/public/images/products/watch.png";

function ProductGallery() {
  return (
    <div className="h-130 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-6">
      <ul className="order-2 snap-x md:snap-y md:order-1 flex md:flex-col gap-3 overflow-x-scroll md:overflow-y-scroll no-scrollbar">
        {/*product images */}
        {Array.from({ length: 5 }, (_, i) => (
          <li
            key={i}
            className="min-w-20 h-20 md:w-24 md:h-24 snap-start first:border-primary first:border-2 bg-gray-200 rounded-2xl p-2 flex-center"
          >
            <Image src={watch} placeholder="blur" alt="watch" />
          </li>
        ))}
      </ul>
      {/*selected image */}
      <div className="relative flex-center bg-gray-200 rounded-2xl order-1">
        <Image src={watch} width={450} placeholder="blur" alt="watch" />
      </div>
    </div>
  );
}

export default ProductGallery;
// min-w-18 h-20 md:w-24 md:h-24
