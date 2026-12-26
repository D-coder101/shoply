import { GiCheckMark } from "react-icons/gi";

const lists = [
  "Always-on Retina display",
  "Advanced health sensors",
  "Super fast charging",
];

function ProductDescription() {
  return (
    <div className="py-5 space-y-4">
      <p>
        The Apple Watch Series 10 features a bigger display, improved
        performance and advanced health tracking. Perfect for a healthier, more
        connected lifestyle.
      </p>
      <ul className="space-y-3">
        {lists.map((list) => (
          <li key={list} className="flex items-center gap-x-2">
            <span className="size-6 flex-center rounded-full flex-center bg-green-100 p-1 text-green-700">
              <GiCheckMark />
            </span>
            <p>{list}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductDescription;
