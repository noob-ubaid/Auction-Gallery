import React from "react";
const menu = [
  {
    id: 1,
    name: "Home",
  },
  {
    id: 2,
    name: "Auctions",
  },
  {
    id: 3,
    name: "Categories",
  },
  {
    id: 4,
    name: "How to works",
  },
];
const Footer = () => {
  return (
    <div className="flex items-center justify-center py-20">
      <div>
        <h2 className="text-[27px] font-medium text-center text-blue-600">
          Auction<span className="text-yellow-500 font-semibold ">Gallery</span>
        </h2>
        <div className="flex items-center justify-center text-[20px] gap-5 my-3">
          <h4>Bid.</h4>
          <h4>Win.</h4>
          <h4>Own.</h4>
        </div>
        <div className="flex items-center gap-12 ">
          {menu.map((list) => (
            <p key={list.id} className="text-[18px] hover:cursor-pointer">
              {list.name}
            </p>
          ))}
        </div>
        <p className="text-center mt-3">&copy; 2025 AuctionHub. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
