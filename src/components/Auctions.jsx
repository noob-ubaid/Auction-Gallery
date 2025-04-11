import React, { useEffect, useState } from "react";
import Table from "./Table";
const Auctions = ({handleBid , disabledButtons}) => {
  const [tables, setTables] = useState([]);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setTables(data));
  });

  return (
    <table className="w-full ">
      <thead>
        <tr className="h-14 ">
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
          <Table disabledButtons={disabledButtons} handleBid={handleBid} key={table.id} table={table}></Table>
        ))}
      </tbody>
    </table>
  );
};

export default Auctions;
