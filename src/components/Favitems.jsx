import React from "react";
import { FaHeart } from "react-icons/fa";
const Favitems = () => {
  return (
    <>
      <div className="flex justify-center py-3 items-center gap-3 border-b border-[#DCE5F3]">
        <FaHeart className="text-3xl " />
        <h4 className="text-3xl font-medium">Favorite Items</h4>
      </div>
      <div className="flex items-center justify-center border-b border-[#DCE5F3]">
        <div className="flex flex-col items-center py-12 justify-center ">
          <h4 className="text-2xl font-medium">No favorites yet</h4>
          <p className="text-center opacity-80 mt-3">
            Click the heart icon on any item <br /> to add it to your favorites
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between p-5">
        <h4 className="text-[22px] font-medium">Total Bids Amount</h4>
        <p className="font-medium text-lg">$0000</p>
      </div>
    </>
  );
};

export default Favitems;
