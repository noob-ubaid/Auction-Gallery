import React from "react";
import { FaHeart } from "react-icons/fa";
const Table = ({ table, handleBid , disabledButtons}) => {
  return (
    <>
      <tr
        className=" text-center w-full  h-[50px]   border-t border-t-[#DCE5F3]"
        key={table.id}
      >
        <td className="font-normal pl-4 py-2 md:font-medium text-center ">
          <img className="w-20 h-20 object-cover rounded-md" src={table.image} alt="" />
        </td>
        <td className="font-normal md:font-medium text-left ">{table.title}</td>
        <td className="font-normal md:font-medium text-center">
          $ {table.currentBidPrice}
        </td>
        <td className="font-normal md:font-medium text-center">
          {table.timeLeft}
        </td>
        <td className="font-normal md:font-medium  text-center">
          <button disabled={disabledButtons[table.id]}  className={` ${
            disabledButtons[table.id]
              ? 'text-red-500 cursor-not-allowed'
              : 'text-black'
          }`} onClick={() => handleBid(table, table.currentBidPrice)}>
            <FaHeart size={25} />
          </button>
        </td>
      </tr>
    </>
  );
};

export default Table;
