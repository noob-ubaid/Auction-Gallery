import "./App.css";
import Auctions from "./components/Auctions";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { FaHeart } from "react-icons/fa";
import {  toast } from 'react-toastify';
function App() {
  const handleBid = (table) =>{
    toast("Items Added to your Favourite Lists")
    console.log(table)
  }
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <div className="bg-[#EBF0F5] w-full py-24">
        <div className="w-[1600px] mx-auto">
          <h2 className="text-3xl font-medium text-[#0E2954]">
            Active Auctions
          </h2>
          <p className="text-lg my-3">
            Discover and bid on extraordinary items
          </p>
          <div className="flex gap-6 items-start mt-8">
            <div className="w-[70%] bg-white rounded-2xl ">
              <Auctions handleBid={handleBid}></Auctions>
            </div>

            {/*  right side */}
            <div className="w-[30%] bg-white rounded-2xl">
              <div className="flex justify-center py-3 items-center gap-3 border-b border-[#DCE5F3]">
                <FaHeart className="text-3xl " />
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
      <Footer></Footer>
    </>
  );
}

export default App;
