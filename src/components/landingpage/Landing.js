import React from "react";
import Navbar from "./navbar/Navbar";
import Banner from "./Banner/Banner";
import Markitcap from "./markitcap/Markitcap";
import Cryptochart from "./cryptochart/Cryptochart";
import Upcomingevents from "./upcomingevents/Upcomingevents";
import Latestartical from "./latestartical/Latestartical";
import UpToDate from "./uptodate/UpToDate";
import Footer from "./footer/Footer";

const Landing = () => {
  return (
    <>
      <Navbar />
      <Banner />
      <Markitcap />
      <Cryptochart />
      <Upcomingevents />
      <Latestartical />
      <UpToDate />
      <Footer />
    </>
  );
};

export default Landing;
