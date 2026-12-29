import Image from "next/image";
import { IoIosArrowRoundForward } from "react-icons/io";

import { bannerSlidesData } from "@/lib/placeholder-data";
import Carousel from "./carousel";
import Button from "../button-v1";

function ProductBannerCarousel() {
  return (
    <Carousel autoSlide={true} autoSlideInterval={2000}>
      {bannerSlidesData.map(
        (
          { tag, btnText, text1, text2, styledText, title1, title2, img },
          i,
        ) => (
          <div
            className="grid grid-rows-[1fr_auto] md:grid-rows-1 grid-cols-5 items-center px-5 md:px-10 lg:px-20 py-5 min-w-full bg-primary/10 rounded-2xl"
            key={i}
          >
            {/*content */}
            <div className="flex flex-col col-span-5 lg:col-span-2 gap-4 md:gap-6">
              <span className="rounded-full w-fit bg-background px-2 py-1 font-semibold text-primary text-sm">
                {tag}
              </span>
              <p className="font-extrabold text-4xl lg:text-6xl">
                {title1} <span className="text-primary">{styledText}</span>{" "}
                {title2}
              </p>
              <div>
                <p>{text1}</p>
                <p>{text2}</p>
              </div>

              <Button className="rounded-full group w-fit" size={"md"}>
                {btnText}
                <IoIosArrowRoundForward className="text-white size-8 duration-300 group-hover:-translate-x-1" />
              </Button>
            </div>
            {/*images */}
            <div className="col-start-3 lg:col-start-4 col-span-3 lg:col-span-2">
              <Image src={img} placeholder="blur" alt="bag" />
            </div>
          </div>
        ),
      )}
    </Carousel>
  );
}

export default ProductBannerCarousel;
