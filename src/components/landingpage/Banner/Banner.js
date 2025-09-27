"use client";
import Link from "next/link";
import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import useMarketcapData from "../../../hooks/generichooks/useMarketCapData";
import { useRouter } from "next/router";
const Banner = () => {
  const router = useRouter();
  const [show5, setShow5] = useState(false);
  const { trending, fetchTrending, trendingLoading } = useMarketcapData();

  const handleClose5 = () => setShow5(false);
  const handleShow5 = async () => {
    setShow5(true);
    fetchTrending(); // 🔹 fetch trending when modal opens
  };
  console.log("trending coins", trending)
  return (
    <>
      <section className="banner_prnt">
        <div className="bannnerchld">
          <video
            className="main-banner-video"
            muted="muted"
            playsInline="playsInline"
            autoPlay
            loop
            width="100%"
            id="myVideo"
          >
            <source
              src="\assets\landingassets\abstract-white-elegant-background-2025-09-02-05-46-31-utc.mp4"
              type="video/mp4"
            />
          </video>

          <div className="cnt_banner">
            <h1 className="heading_banner">
              Track All Your Wallets & Exchanges From One Place
            </h1>
            <p className="text_banner">
              Connect your entire portfolio to track, buy, swap, and stake your
              assets.
            </p>
            <Link href="/createportfolio">
              <button className="banner_btn">Create Portfolio</button>
            </Link>

            {/* Search Input */}
            <div className="inputsearch_banner">
              <input
                onClick={handleShow5}
                className="input_banner"
                type="search"
                placeholder="Search wallet addresses, assets on any blockchain"
              />
              <svg
                className="svg_search_banner"
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="15"
                viewBox="0 0 14 15"
                fill="none"
              >
                <path
                  d="M9.57576 10.0756L11.6668 12.1667L9.57576 10.0756ZM10.8184 7.07575C10.8184 9.41877 8.91898 11.3182 6.57596 11.3182C4.2329 11.3182 2.3335 9.41877 2.3335 7.07575C2.3335 4.73274 4.2329 2.83334 6.57596 2.83334C8.91898 2.83334 10.8184 4.73274 10.8184 7.07575Z"
                  stroke="#141519"
                  strokeWidth="1.33333"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <Modal className="searchmodal" show={show5} onHide={handleClose5} centered>
        <Modal.Body>
          <div className="input_search">
            <input
              className="search_input"
              type="text"
              placeholder="Search Assets or Wallets"
            />
            <svg
              className="search_svg"
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M9.57576 9.57576L11.6668 11.6668L9.57576 9.57576ZM10.8184 6.5759C10.8184 8.91892 8.91898 10.8183 6.57596 10.8183C4.2329 10.8183 2.3335 8.91892 2.3335 6.5759C2.3335 4.23289 4.2329 2.3335 6.57596 2.3335C8.91898 2.3335 10.8184 4.23289 10.8184 6.5759Z"
                stroke="#141519"
                strokeWidth="1.33333"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="searchcontent">
            <div className="maintabsss radious_border">
              <div className="bottomcontentparent">
                {trendingLoading ? (
                  <div className="innermaincontent">
                    <p>Loading trending coins...</p>
                  </div>
                ) : trending?.length > 0 ? (
                  trending?.map((coin, i) => (
                    <div
                      onClick={() => {
                        // ✅ Next.js
                        router.push(`/coindetail/${coin?.coinId}`);
                        // ✅ React Router
                        // navigate(`/coindetail/${coin.id}`);
                      }}
                      key={i} className="innermaincontent dfdfgfdgdfg">
                      <div className="left">
                        <img
                          src={coin.imageurl || "/assets/default-coin.svg"}
                          alt={coin.symbol}
                          className="img-fluid"
                        />
                        <p>
                          {coin.name} <span>{coin.symbol}</span>
                        </p>
                      </div>
                      <div className="right">
                        <h6>${coin.currentprice?.toFixed(4) || "0.00"}</h6>
                        <p> {parseFloat(coin.change1h) >= 0 ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                            <path
                              d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                              fill="#464646"
                            />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                            <path
                              d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                              fill="#464646"
                            />
                          </svg>
                        )}
                          {coin.change1h?.toFixed(4)}%</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="innermaincontent">
                    <p>No trending data</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Banner;
