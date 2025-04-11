import React from "react";
import { FaHeart } from "react-icons/fa";
import { RxCross1 } from "react-icons/rx";
const Addeditems = ({ favList , bidPrice , handleCross}) => {
  return (
    <div>
      <div className="flex justify-center py-3 items-center gap-3">
        <FaHeart className="text-3xl " />
        <h4 className="text-3xl font-medium">Favorite Items</h4>
      </div>
      <div className="flex flex-col gap-3">
        {favList.map((list, index) => (
          <div key={index} className="border-t border-t-[#DCE5F3]">
            <div className="flex items-center gap-3 p-4">
              <img className="w-16 h-16 object-cover rounded-md" src={list.image} alt="" />
              <div className="w-full">
                <div className="flex gap-2 justify-between ">
                  <p className="text-[14px] font-medium ">{list.title}</p>
                  <button onClick={() => handleCross(list.id)}>
                    <RxCross1 size={20} />
                  </button>
                </div>
                <div className="flex items-center gap-6 mt-2">
                  <p className="text-[#0E2954]">${list.currentBidPrice}</p>
                  <p className="text-[#0E2954]">Bids: {list.bidsCount}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between p-5 border-t border-t-[#DCE5F3]">
        <h4 className="text-[22px] font-medium">Total Bids Amount</h4>
        <p className="font-medium text-lg">${bidPrice}</p>
      </div>
    </div>
  );
};

export default Addeditems;
