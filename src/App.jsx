import { useState } from "react";
import "./App.css";
import Auctions from "./components/Auctions";
import Banner from "./components/Banner";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { toast } from "react-toastify";
import Favitems from "./components/Favitems";
import Addeditems from "./components/Addeditems";
function App() {
  const [favList, setFavList] = useState([]);
  const [bidPrice, setBidPrice] = useState(0);
  const [disabledButtons, setDisabledButtons] = useState({});
  const handleBid = (table, tk ) => {
    toast.success("Items Added to your Favourite Lists");
    setFavList([...favList, table]);
    const convertedTk = parseFloat(tk);
    const newTk = bidPrice + convertedTk;
    setBidPrice(newTk);
    handleColor(table.id)
  };
 const handleColor = (id) => {
  setDisabledButtons((prev) => ({
    ...prev,
    [id]: true,
  }));
 }
  const handleCross = (id) => {
    toast.warn("Items Removed from your Favourite List");
    const remainingCard = favList.filter((card) => card.id !== id);
    setFavList(remainingCard);
  };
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
              <Auctions disabledButtons={disabledButtons} handleBid={handleBid}></Auctions>
            </div>

            {/*  right side */}
            <div className="w-[30%] bg-white rounded-2xl">
              {favList.length > 0 ? (
                <Addeditems
                  bidPrice={bidPrice}
                  handleCross={handleCross}
                  favList={favList}
                ></Addeditems>
              ) : (
                <Favitems></Favitems>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer></Footer>
    </>
  );
}

export default App;
