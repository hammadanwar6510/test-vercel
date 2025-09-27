import React from "react";
import Explorenavbar from "../Explorelanding/explorenavbar/Explorenavbar";
import Footer from "../landingpage/footer/Footer";
import Comparedata from "./comparedata/Comparedata";
import Comparebanner from "./comparebanner/Comparebanner";

const Comparecoin = () => {
  return (
    <>
      <Explorenavbar />
      <Comparebanner />
      <Comparedata />
      <Footer />
    </>
  );
};

export default Comparecoin;
