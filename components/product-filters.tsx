import { filters } from "@/lib/placeholder-data";
import { FaRegStar, FaStar } from "react-icons/fa6";

function ProductFilters() {
  return (
    <div className="rounded-xl bg-white flex flex-col gap-6 px-5 pt-5 pb-10 shadow-box">
      {/*filter header */}
      <div className="flex items-center justify-between font-bold">
        <p className="text-xl">Filters</p>
        <button className="focus:outline-none font-medium cursor-pointer hover:text-blue-800 text-info">
          Clear all
        </button>
      </div>
      {/*filter by category */}
      {filters.map(({ filterTypes, title }) => (
        <div className="space-y-3" key={title}>
          <p className="font-semibold text-lg capitalize">{title}</p>
          <ul className="space-y-2">
            {filterTypes.map(({ name, count }) => (
              <li className="font-medium flex items-center gap-3" key={name}>
                <input type="checkbox" className="size-5" />
                <p className=" capitalize">
                  {name}{" "}
                  {count && (
                    <span className="text-gray-500 font-medium text-sm">
                      ({count})
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {/*rating filters */}
      <div className="space-y-3">
        <p className="font-semibold text-lg capitalize">Rating</p>
        <ul className="space-y-2">
          <li className="font-medium flex items-center gap-3">
            <input type="checkbox" className="size-5" />
            <span className="flex gap-1">
              {Array.from({ length: 4 }, (_, i) => (
                <FaStar key={i} className="size-3 text-yellow-400" />
              ))}
              <FaRegStar className="size-3 text-yellow-400" />
            </span>
            <p className="capitalize text-sm">& up</p>
          </li>
          <li className="font-medium flex items-center gap-3">
            <input type="checkbox" className="size-5" />
            <span className="flex gap-1">
              {Array.from({ length: 3 }, (_, i) => (
                <FaStar key={i} className="size-3 text-yellow-400" />
              ))}
              {Array.from({ length: 2 }, (_, i) => (
                <FaRegStar key={i} className="size-3 text-yellow-400" />
              ))}
            </span>
            <p className="capitalize text-sm">& up</p>
          </li>
          <li className="font-medium flex items-center gap-3">
            <input type="checkbox" className="size-5" />
            <span className="flex gap-1">
              {Array.from({ length: 2 }, (_, i) => (
                <FaStar key={i} className="size-3 text-yellow-400" />
              ))}
              {Array.from({ length: 3 }, (_, i) => (
                <FaRegStar key={i} className="size-3 text-yellow-400" />
              ))}
            </span>
            <p className="capitalize text-sm">& up</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default ProductFilters;
