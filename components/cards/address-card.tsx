import { BiSolidEditAlt } from "react-icons/bi";

function AddressCard() {
  return (
    <li className="flex flex-wrap gap-3 items-center justify-between rounded-2xl p-5 shadow-box">
      <div className="flex gap-x-3">
        <input type="radio" className="accent-primary size-5" />
        <div className="font-semibold">
          <h3 className="text-lg">John Doe</h3>
          <p className="text-gray-500">123 Tech Street, Abuja </p>
          <p className="text-gray-500">FCT, Nigeria 900001 </p>
        </div>
      </div>
      {/*edit btn */}
      <button className="cursor-pointer flex items-center gap-x-2 focus:outline-none font-semibold  text-blue-600 hover:text-blue-800">
        <BiSolidEditAlt /> Edit
      </button>
    </li>
  );
}

export default AddressCard;
