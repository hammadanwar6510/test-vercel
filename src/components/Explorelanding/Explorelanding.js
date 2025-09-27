import React from "react";
import Explorenavbar from "./explorenavbar/Explorenavbar";
import Exploremarketcap from "./exploremarkitecap/Exploremarketcap";
import TabsParent from "./Tabs/TabsParent";
import UpToDate from "../landingpage/uptodate/UpToDate";
import Footer from "../landingpage/footer/Footer";

const Explorelanding = () => {
  return (
    <>
      <Explorenavbar />
      <Exploremarketcap />
      <TabsParent />
      <UpToDate />
      <Footer />
    </>
  );
};

export default Explorelanding;
