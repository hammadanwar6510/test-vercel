import React from "react";
import Navbar from "../landingpage/navbar/Navbar";
import Footer from "../landingpage/footer/Footer";
import Walletassets from "./walletassets/Walletassets";
import Assets from "./assets/Assets";
import Nft from "./nft/Nft";
import Whalestransaction from "./whallestransaction/Whalestransaction";
import Transaction from "./transaction/Transaction";
import Explorenavbar from "../Explorelanding/explorenavbar/Explorenavbar";
import TopCounterparts from "./TopCounterparts/TopCounterparts";
import Defi from "./defi/Defi";
import Exchangeusage from "./exchangeusage/Exchangeusage";

const Walletanalaysis = () => {
  return (
    <>
      <Explorenavbar />
      <Walletassets />
      <Assets />
      <Nft />
      <Whalestransaction />
      <Transaction />
      <Exchangeusage />
      <TopCounterparts />
      <Defi />
      <Footer />
    </>
  );
};

export default Walletanalaysis;
