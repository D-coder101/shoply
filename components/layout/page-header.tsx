import { IoIosArrowForward } from "react-icons/io";

function PageHeader() {
  return (
    <div className="space-y-3">
      <ul className="flex items-center gap-1.5 font-medium text-secondary-text">
        <li>Home</li>
        <IoIosArrowForward />
        <li className=" text-primary">Shop</li>
      </ul>

      <div>
        <p className="text-3xl font-bold">Shop All Products</p>
        <p className="font-medium text-secondary-text">
          Discover our wide range of products
        </p>
      </div>
    </div>
  );
}

export default PageHeader;
