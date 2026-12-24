"use client";

import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useState } from "react";

interface ICarousel {
  children: React.ReactNode[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
}

function Carousel({
  children: slides,
  autoSlide = false,
  autoSlideInterval = 2000,
}: ICarousel) {
  const [curr, setCurr] = useState(0);

  const prev = () =>
    setCurr((curr) => (curr === 0 ? slides?.length - 1 : curr - 1));

  //memoized next func to avoid re-renders
  const next = useCallback(() => {
    setCurr((curr) => (curr === slides?.length - 1 ? 0 : curr + 1));
  }, [slides.length]);

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);

    return () => {
      clearInterval(slideInterval);
    };
  }, [autoSlide, autoSlideInterval, next]);

  return (
    <div className="overflow-hidden relative group">
      {/*slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out h-full w-full"
        style={{ transform: `translateX(-${curr * 100}%)` }}
      >
        {slides}
      </div>

      {/*controls */}
      <button
        className="p-2 top-1/2 hover:bg-primary hover:text-white absolute -translate-y-full left-3 cursor-pointer rounded-full shadow bg-white/80 text-gray-800 focus:outline-none opacity-0 group-hover:opacity-100 duration-200 ease-in-out"
        onClick={prev}
      >
        <ChevronLeftIcon className="size-6" />
      </button>
      <button
        className="p-2 top-1/2 hover:bg-primary hover:text-white absolute -translate-y-full  right-3 cursor-pointer rounded-full shadow bg-white/80 text-gray-800 focus:outline-none opacity-0 group-hover:opacity-100 duration-200 ease-in-out"
        onClick={next}
      >
        <ChevronRightIcon className="size-6" />
      </button>

      {/*indicators */}
      {slides.length > 1 && (
        <div className="flex justify-center items-center gap-x-2 mt-3">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`transition-colors duration-300 ease-in-out w-2 h-2  rounded-full focus:outline-none ${
                curr === i ? "w-4 bg-primary" : " bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Carousel;
