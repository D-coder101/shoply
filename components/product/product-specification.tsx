const specs = [
  { name: "brand", value: "apple" },
  { name: "Model", value: "Series 10" },
  { name: "Colour", value: "black" },
  { name: "Warranty", value: "1 year" },
];

function ProductSpecification() {
  return (
    <div className="py-5 space-y-4">
      <h2 className="font-semibold text-xl">General</h2>

      <ul>
        {specs.map(({ name, value }, i) => (
          <li
            key={name}
            className={`${i % 2 === 0 && "bg-gray-100"} text-gray-800 capitalize  px-4 py-3 grid grid-cols-2`}
          >
            <span>{name}</span>
            <strong>{value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductSpecification;
