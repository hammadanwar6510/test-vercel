import React, {useEffect, useState} from "react";
import Explorenavbar from "../Explorelanding/explorenavbar/Explorenavbar";
import Footer from "../landingpage/footer/Footer";
import Sidecoindetail from "./sidecoindetail/Sidecoindetail";
import axios from "axios";
import { useRouter } from "next/router"; 

const Coindetail = () => {
   const router = useRouter();
  const { id } = router.query; // get id from route

  // console.log("id here is", id)

  const [coin, setCoin] = useState(null);

  useEffect(() => {
    if (id) {
      fetchCoinDetail(id);
    }
  }, [id]);

  const fetchCoinDetail = async (coinId) => {
    try {
      const res = await axios.get(`https://dev-api-cryptobasic.quecko.org/coins/byId/`, {
        params: { id: coinId },
      });
      setCoin(res.data);
    } catch (error) {
      console.error("Error fetching coin detail:", error);
    }
  };
  return (
    <>
      <Explorenavbar />
      <Sidecoindetail />
      <Footer />
    </>
  );
};

export default Coindetail;
