import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

function Search() {
  return (
    <div className="relative">
      {/*search*/}
      <input
        type="text"
        placeholder="Search for products..."
        className="focus:outline-none text-sm peer focus:ring-2 focus:ring-primary pl-10 transition-all duration-300  w-full rounded-full bg-gray-100 py-2.5 pr-6"
      />
      {/*search icon */}
      <MagnifyingGlassIcon className="transition-all duration-300 absolute peer-focus:text-primary text-secondary-text size-5 top-1/2 left-3 -translate-y-1/2" />
    </div>
  );
}

export default Search;
