import React, { useEffect, useState } from "react";
import { FaHeart } from "react-icons/fa";
import Table from "./Table";
const Auctions = ({handleBid}) => {
  const [tables, setTables] = useState([]);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setTables(data));
  });

  return (
    <table className="w-full ">
      <thead>
        <tr className="h-14 border-b border-b-[#DCE5F3]">
          <th colSpan={2} className="text-left pl-4">
            Items
          </th>
          <th>Courrent Bid</th>
          <th>Time Left</th>
          <th>Bid Now</th>
        </tr>
      </thead>
      <tbody>
        {tables.map((table) => (
          <Table handleBid={handleBid} key={table.id} table={table}></Table>
        ))}
      </tbody>
    </table>
  );
};

export default Auctions;
