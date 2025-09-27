import React from "react";
import Profiledetail from "./profiledetail/Profiledetail";
import Explorenavbar from "../Explorelanding/explorenavbar/Explorenavbar";
import Footer from "../landingpage/footer/Footer";
import Profilearticals from "./Profilearticals";

const Myprofilelanding = () => {
  return (
    <>
      <Explorenavbar />
      <Profiledetail />
      <Profilearticals />
      <Footer />
    </>
  );
};

export default Myprofilelanding;
