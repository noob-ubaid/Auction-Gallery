import React, { useEffect, useState } from "react";
import { CiHeart } from "react-icons/ci";
const Auctions = () => {
  const [tables, setTables] = useState([]);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setTables(data));
  }, []);
  return (
    <div className="bg-[#EBF0F5] w-full py-24">
      <div className="w-[1600px] mx-auto">
        <h2 className="text-3xl font-medium text-[#0E2954]">Active Auctions</h2>
        <p className="text-lg my-3">Discover and bid on extraordinary items</p>
        <div className="flex gap-6 items-start mt-8">
          <div className="w-[70%] bg-white rounded-2xl ">
            <table className="w-full ">
              <thead>
                <tr className="h-12">
                  <th colSpan={2} className="text-left pl-4">
                    Items
                  </th>
                  <th>Courrent Bid</th>
                  <th>Time Left</th>
                  <th>Bid Now</th>
                </tr>
              </thead>
              <tbody>
                {tables?.map((tab) => {
                  return (
                    <tr
                      className=" text-center w-full  h-[50px]   border-b border-b-gray-400"
                      key={tab.id}
                    >
                      <td className="font-normal pl-4 py-2 md:font-medium text-center ">
                        <img
                          className="w-16 h-16 object-cover"
                          src={tab.image}
                          alt=""
                        />
                      </td>
                      <td className="font-normal md:font-medium text-left ">
                        {tab.title}
                      </td>
                      <td className="font-normal md:font-medium text-center">
                        {tab.currentBidPrice}
                      </td>
                      <td className="font-normal md:font-medium text-center">
                        {tab.timeLeft}
                      </td>
                      <td className="font-normal md:font-medium pl-10 text-center">
                        <CiHeart className="text-2xl " />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/*  right side */}
          <div className="w-[30%] bg-white rounded-2xl">
            <div className="flex justify-center py-3 items-center gap-3 border-b border-[#DCE5F3]">
              <CiHeart className="text-3xl " />
              <h4 className="text-3xl font-medium">Favorite Items</h4>
            </div>
            <div className="flex items-center justify-center border-b border-[#DCE5F3]">
              <div className="flex flex-col items-center py-12 justify-center ">
                <h4 className="text-2xl font-medium">No favorites yet</h4>
                <p className="text-center opacity-80 mt-3">
                  Click the heart icon on any item <br /> to add it to your
                  favorites
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between p-5">
              <h4 className="text-[22px] font-medium">Total Bids Amount</h4>
              <p className="font-medium text-lg">$0000</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auctions;
