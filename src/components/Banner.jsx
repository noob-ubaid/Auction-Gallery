import React from "react";
const Banner = () => {
  return (
    <div className="bg-[url('/banner.png')] w-full h-[720px] bg-cover bg-center ">
      <div className="flex flex-col h-full pl-24 justify-center">
        <h4 className="text-white text-[45px] font-medium">
          Bid on Unique Items from <br /> Around the World
        </h4>
        <p className="text-white  font-light opacity-80 my-2 text-[18px]">
          Discover rare collectibles, luxury goods, and vintage <br /> treasures in our
          curated auctions
        </p>
        <button className="text-lg font-medium bg-white w-[230px] mt-2 text-[#010000] px-4 py-2 rounded-full">Explore Auctions</button>
      </div>
    </div>
  );
};

export default Banner;
