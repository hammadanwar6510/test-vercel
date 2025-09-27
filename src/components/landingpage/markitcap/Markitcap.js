"use client";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import useMarketcapData from "../../../hooks/generichooks/useMarketCapData"; 
// import { useEffect } from "react";
// Load GaugeChart only on the client
const GaugeChart = dynamic(() => import("react-gauge-chart"), {
  ssr: false,
});
const Markitcap = () => {


  const value = 100; // yahan apna value set karo
  const percent = value / 100;
  const angle = percent * 90 - 180;
  const lineWidth = 260;
  const dotX = percent * lineWidth;

  const { marketData, error, loading } = useMarketcapData();

  const PlaceholderRow = (i) => {
    return (
      <tr key={i}>
        {/* Left: Logo + Symbol */}
        <td>
          <div className="d-flex align-items-center">
            {/* Circle Skeleton for Logo */}
            <span
              className="placeholder rounded-circle bg-secondary placeholder-wave" style={{ width: "32px", height: "32px" }}></span>

            {/* Symbol text skeleton */}
            <span className="placeholder col-3 ms-2 placeholder-wave" style={{ width: "100px", height: "8px", borderRadius: "100px" }}></span>
          </div>
        </td>

        {/* Price skeleton */}
        <td>
          <span className="placeholder col-4 placeholder-wave" style={{ width: "30px", height: "8px", borderRadius: "100px" }} ></span>
        </td>

        {/* Change % skeleton */}
        <td>
          <span className="placeholder col-2 placeholder-wave"></span>
        </td>
      </tr>
    );
  };

  // console.log("main api here", marketData)

  // if (loading) return <p>Loading...</p>;
  // if (error) return <p>{error}</p>;

  return (
    <>
      <section className="markitcap_prnt">
        <div className="small-container ">
          <div className="markit_detail_page">
            <h1 className="tagline_markitcap">
              Today's Crypto Prices by Market Cap
            </h1>
            <div className="markit_main">
              <div className="markit_left">
                <div className="season_div">
                  <div className="coin_name">
                    <h5 className="alt_season">Altcoin Season</h5>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="12"
                      viewBox="0 0 13 12"
                      fill="none"
                    >
                      <path
                        d="M4.8335 9L7.8335 6L4.8335 3"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="tag_count">
                    <h4 className="count_div">
                      <span>43</span>/100
                    </h4>
                    <div className="tag_line_prnt">
                      <p className="bitcoin">Bitcoin</p>
                      <p className="bitcoin">Altcoin</p>
                    </div>
                    {/* <div className="timeline" onClick={handleClick}>
                      <div className="progress orange"></div>
                      <div className="progress blue"></div>
                      <div
                        className="dot"
                        style={{ left: `${position}%` }}
                      ></div>
                    </div> */}

                    {/* <img
                      className="img-fluid"
                      src="\assets\landingassets\progressline.svg"
                      alt=""
                    /> */}
                    <div className="progressbar">
                      <div
                        className="progressline_wrapper"
                        style={{
                          width: lineWidth,
                          margin: "0px auto",
                        }}
                      >
                        {/* Progress background line */}
                        <div
                          style={{
                            height: "6px",
                            borderRadius: "6px",
                            background: "#ddd",
                            width: "100%",
                            position: "relative",
                          }}
                        >
                          {/* Progress fill */}
                          <div
                            style={{
                              height: "100%",
                              borderRadius: "6px",
                              background:
                                "linear-gradient(90deg, #F68819, #FBDAB8, #C1CCFD, #3156FA)",
                              width: `${percent * 100}%`,
                              transition: "width 0.3s ease",
                            }}
                          ></div>
                        </div>

                        {/* Dot that moves */}
                        <div
                          className="dot_img"
                          style={{
                            position: "absolute",
                            top: "50%",
                            left: `${dotX}px`,
                            transform: "translate(-50%, -50%)",
                          }}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 15 15"
                            fill="none"
                          >
                            <circle
                              cx="7.5"
                              cy="7.5"
                              r="6"
                              fill="#141519"
                              stroke="#F9F9F9"
                              strokeWidth="2"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="season_div bg_color_change">
                  <div className="coin_name coin_name_sec">
                    <h5 className="alt_season">Fear & Greed</h5>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="12"
                      viewBox="0 0 13 12"
                      fill="none"
                    >
                      <path
                        d="M4.8335 9L7.8335 6L4.8335 3"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                  <div className="chart_main">
                    {/* <img
                      className=""
                      src="\assets\landingassets\nutrelimg.svg"
                      alt=""
                    /> */}

                    <div
                      className="chartinner_type"
                      style={{ position: "relative" }}
                    >
                      <GaugeChart
                        className="chart_gage"
                        id="final-gauge"
                        nrOfLevels={30}
                        arcsLength={[0.2, 0.2, 0.2, 0.2, 0.2]}
                        colors={[
                          "#EA3943",
                          "#EA8C00",
                          "#F3D42F",
                          "#93D900",
                          "#16C784",
                        ]}
                        percent={percent}
                        arcWidth={0.15}
                        needleHidden={true}
                        hideText={true}
                        marginInPercent={0.02}
                        style={{ width: "110px" }}
                      />

                      {/* Moving Dot */}
                      <div
                        className="dot_img"
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: `rotate(${angle}deg) translateX(33px)`, // adjust 135px based on chart size
                          transformOrigin: "center center",
                          width: "15px",
                        }}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M7.5 1.06738C11.0524 1.06738 13.9326 3.94759 13.9326 7.5C13.9326 11.0524 11.0524 13.9326 7.5 13.9326C3.94759 13.9326 1.06738 11.0524 1.06738 7.5C1.06738 3.94759 3.94759 1.06738 7.5 1.06738Z"
                            fill="#141519"
                            stroke="#F9F9F9"
                            strokeWidth="2.13559"
                          />
                        </svg>
                      </div>

                      {/* Value + Label */}
                      <div style={{ textAlign: "center", marginTop: "-35px" }}>
                        <h2
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#141519",
                            fontFamily: "helvetica ",
                          }}
                        >
                          {marketData?.stats?.data?.fear_greed_now}
                        </h2>
                        <p
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#7E7E7E",
                            fontFamily: "helvetica ",
                          }}
                        >
                          {marketData?.stats?.data?.fear_greed_now_label}
                        </p>
                      </div>
                    </div>
                    <div className="right_count">
                      <div className="now_count">
                        <h4 className="tag_now">Now</h4>
                        <p className={marketData?.stats?.data?.fear_greed_now_label === "Greed" ? "count-result green_color" : "count-result"}>{marketData?.stats?.data?.fear_greed_now_label} - {marketData?.stats?.data?.fear_greed_now}</p>
                      </div>
                      <div className="now_count">
                        <h4 className="tag_now">Yesterday</h4>
                        <p className={marketData?.stats?.data?.fear_greed_yesterday_label === "Greed" ? "count-result green_color" : "count-result"}>{marketData?.stats?.data?.fear_greed_yesterday_label} - {marketData?.stats?.data?.fear_greed_yesterday}</p>
                      </div>
                      <div className="now_count">
                        <h4 className="tag_now">Last Month</h4>
                        <p className={marketData?.stats?.data?.fear_greed_last_month_label === "Greed" ? "count-result green_color" : "count-result"}>
                          {marketData?.stats?.data?.fear_greed_last_month_label} - {marketData?.stats?.data?.fear_greed_last_month}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="markit_middle">
                <div className="header_table">
                  <h4 className="tag_table">top gainers</h4>{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M5.16699 9L8.16699 6L5.16699 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>{" "}
                </div>
                <table className="tableprnt">
                  <tbody>
                    {marketData?.gainers?.data?.coins?.length > 0 ? (
                      marketData.gainers.data.coins.map((coin, index) => {
                        const price =
                          coin?.currentprice !== undefined && coin?.currentprice !== null
                            ? parseFloat(coin.currentprice).toLocaleString(undefined, {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })
                            : "0.00";
                        const change =
                          coin?.change1h !== undefined && coin?.change1h !== null
                            ? parseFloat(coin.change1h).toFixed(2)
                            : "0.00";
                        return (
                          <>
                            <tr key={index} className="tablerowmain">
                              <td className="tabledata padding_tabledata">
                                <div className="innerlineone">
                                  <span>{index + 1}</span>
                                  <div className="userprnt">
                                    <div className="token_table_img">
                                      <img
                                        className="tableimg"
                                        src={coin?.imageurl || "/assets/landingassets/Etherium.svg"}
                                        alt={coin?.symbol}
                                      />
                                    </div>
                                  </div>
                                  <h4 className="nametable">{coin?.symbol || "—"}</h4>
                                </div>
                              </td>

                              {/* Price with commas + 2 decimals */}
                              <td className="tabledata pinkcolor">${price}</td>

                              {/* % Change with 2 decimals */}
                              <td className="tabledata padding_tabledata_right">
                                <div className="innerlineone">
                                  <div className="userprnt">
                                    {parseFloat(change) >= 0 ? (
                                      <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                        <path
                                          d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                          fill="#16C784"
                                        />
                                      </svg>
                                    ) : (
                                      <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                        <path
                                          d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                          fill="#EA3943"
                                        />
                                      </svg>
                                    )}
                                  </div>
                                  <h4 className={`nametable ${parseFloat(change) >= 0 ? "green_color" : "red_color"}`}>
                                    {change}%
                                  </h4>
                                </div>
                              </td>
                            </tr>

                          </>

                        );
                      })
                    ) : (
                      // Show 6 skeleton rows while loading
                      [...Array(6)].map((_, i) => <PlaceholderRow key={i} />)
                    )}
                  </tbody>
                </table>
              </div>
              <div className="markit_middle">
                <div className="header_table">
                  <h4 className="tag_table">top losers</h4>{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M5.16699 9L8.16699 6L5.16699 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>{" "}
                </div>
                <table className="tableprnt table_sec_color">
                  <tbody>
                    {marketData?.losers?.data?.coins?.length > 0 ? (
                      marketData.losers.data.coins.map((coin, index) => (
                        <tr key={index} className="tablerowmain">
                          <td className="tabledata padding_tabledata">
                            <div className="innerlineone">
                              <span>{index + 1}</span>
                              <div className="userprnt">
                                <div className="token_table_img">
                                  <img
                                    className="tableimg"
                                    src={coin?.imageurl || "/assets/landingassets/Etherium.svg"}
                                    alt={coin?.symbol}
                                  />
                                </div>
                              </div>
                              <h4 className="nametable">{coin?.symbol}</h4>
                            </div>
                          </td>
                          <td className="tabledata pinkcolor">
                            $
                            {coin?.currentprice !== undefined && coin?.currentprice !== null
                              ? parseFloat(coin.currentprice).toLocaleString(undefined, {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })
                              : "0.00"}
                          </td>
                          <td className="tabledata padding_tabledata_right">
                            <div className="innerlineone">
                              <div className="userprnt">
                                {coin?.change1h >= 0 ? (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="9"
                                    height="8"
                                    viewBox="0 0 9 8"
                                    fill="none"
                                  >
                                    <path
                                      d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                      fill="#16C784"
                                    />
                                  </svg>
                                ) : (
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="9"
                                    height="8"
                                    viewBox="0 0 9 8"
                                    fill="none"
                                  >
                                    <path
                                      d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                      fill="#EA3943"
                                    />
                                  </svg>
                                )}
                              </div>
                              <h4
                                className={`nametable ${coin?.change1h >= 0 ? "green_color" : "red_color"
                                  }`}
                              >
                                {coin?.change1h !== undefined && coin?.change1h !== null
                                  ? parseFloat(coin.change1h).toFixed(2)
                                  : "0.00"}
                                %
                              </h4>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      // show exactly 6 placeholders
                      [...Array(6)].map((_, i) => <PlaceholderRow key={i} />)
                    )}
                  </tbody>
                </table>

                {/* <table className="tableprnt table_sec_color">
                  <tbody>
                    {marketData?.gainers?.data?.coins?.map((marketData, index) => {
                      return (
                        <tr className="tablerowmain ">
                          <td className="tabledata padding_tabledata">
                            {" "}
                            <div className="innerlineone">
                              <span>2</span>
                              <div className="userprnt">
                                <div className="token_table_img">
                                  <img
                                    className="tableimg"
                                    src="\assets\landingassets\Etherium.svg"
                                    alt=""
                                  />{" "}
                                </div>
                              </div>
                              <h4 className="nametable"> ETH</h4>
                            </div>{" "}
                          </td>
                          <td className="tabledata pinkcolor">$115,303.57</td>
                          <td className="tabledata padding_tabledata_right">
                            <div className="innerlineone">
                              <div className="userprnt">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="9"
                                  height="8"
                                  viewBox="0 0 9 8"
                                  fill="none"
                                >
                                  <path
                                    d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                    fill="#16C784"
                                  />
                                </svg>
                              </div>
                              <h4 className="nametable green_color"> 1.15%</h4>
                            </div>
                          </td>
                        </tr>
                        <tr className="tablerowmain ">
                          <td className="tabledata padding_tabledata">
                            {" "}
                            <div className="innerlineone">
                              <span>3</span>
                              <div className="userprnt">
                                <div className="token_table_img">
                                  <img
                                    className="tableimg"
                                    src="\assets\landingassets\Xrp.svg"
                                    alt=""
                                  />{" "}
                                </div>
                              </div>
                              <h4 className="nametable">XRP</h4>
                            </div>{" "}
                          </td>
                          <td className="tabledata pinkcolor">$115,303.57</td>
                          <td className="tabledata padding_tabledata_right">
                            <div className="innerlineone">
                              <div className="userprnt">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="9"
                                  height="8"
                                  viewBox="0 0 9 8"
                                  fill="none"
                                >
                                  <path
                                    d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                    fill="#EA3943"
                                  />
                                </svg>
                              </div>
                              <h4 className="nametable red_color">0.85%</h4>
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table> */}
              </div>
            </div>
            <div className="markit_values">
              <div className="season_div">
                <div className="coin_name">
                  <h5 className="alt_season">Altcoin Season</h5>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M4.8335 9L7.8335 6L4.8335 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div className="number_values">
                  <h5 className="value_count">$4,034,137,572,190</h5>
                  <div className="value_percent">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                    >
                      <path
                        d="M6.67707 3.17688L4.17707 5.67688C4.15385 5.70012 4.12628 5.71856 4.09593 5.73114C4.06558 5.74372 4.03305 5.7502 4.0002 5.7502C3.96734 5.7502 3.93481 5.74372 3.90446 5.73114C3.87411 5.71856 3.84654 5.70012 3.82332 5.67688L1.32332 3.17688C1.28832 3.14191 1.26448 3.09735 1.25481 3.04883C1.24515 3.00031 1.2501 2.95001 1.26904 2.9043C1.28798 2.8586 1.32005 2.81954 1.3612 2.79207C1.40235 2.7646 1.45072 2.74996 1.5002 2.75H6.5002C6.54967 2.74996 6.59804 2.7646 6.63919 2.79207C6.68034 2.81954 6.71241 2.8586 6.73135 2.9043C6.75029 2.95001 6.75524 3.00031 6.74558 3.04883C6.73592 3.09735 6.71207 3.14191 6.67707 3.17688Z"
                        fill="#464646"
                      />
                    </svg>
                    <p className="percent_digit">3.65%</p>
                  </div>
                </div>
              </div>
              <div className="season_div">
                <div className="coin_name">
                  <h5 className="alt_season">Volume 24h</h5>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M4.8335 9L7.8335 6L4.8335 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div className="number_values">
                  <h5 className="value_count">
                    $
                    {marketData?.stats?.data?.volume_24h !== undefined &&
                      marketData?.stats?.data?.volume_24h !== null
                      ? parseFloat(marketData.stats.data.volume_24h).toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                      : "0.00"}
                  </h5>
                  <div className="value_percent">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                    >
                      <path
                        d="M6.67707 3.17688L4.17707 5.67688C4.15385 5.70012 4.12628 5.71856 4.09593 5.73114C4.06558 5.74372 4.03305 5.7502 4.0002 5.7502C3.96734 5.7502 3.93481 5.74372 3.90446 5.73114C3.87411 5.71856 3.84654 5.70012 3.82332 5.67688L1.32332 3.17688C1.28832 3.14191 1.26448 3.09735 1.25481 3.04883C1.24515 3.00031 1.2501 2.95001 1.26904 2.9043C1.28798 2.8586 1.32005 2.81954 1.3612 2.79207C1.40235 2.7646 1.45072 2.74996 1.5002 2.75H6.5002C6.54967 2.74996 6.59804 2.7646 6.63919 2.79207C6.68034 2.81954 6.71241 2.8586 6.73135 2.9043C6.75029 2.95001 6.75524 3.00031 6.74558 3.04883C6.73592 3.09735 6.71207 3.14191 6.67707 3.17688Z"
                        fill="#464646"
                      />
                    </svg>
                    <p className="percent_digit">
                      {marketData?.stats?.data?.volume_change_24h !== undefined &&
                        marketData?.stats?.data?.volume_change_24h !== null
                        ? `${parseFloat(marketData.stats.data.volume_change_24h).toFixed(2)}%`
                        : "0.00%"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="season_div">
                <div className="coin_name">
                  <h5 className="alt_season">Dominance</h5>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M4.8335 9L7.8335 6L4.8335 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div className="coint_prnt">
                  <div className="coin_line">
                    <div className="imgcoin">
                      <img
                        className="img_token"
                        src="\assets\landingassets\bitcoin.svg"
                        alt=""
                      />
                    </div>
                    <div className="left_coin">
                      <h5 className="coin_namne">BTC</h5>
                      <h4 className="coin_percent">
                        {marketData?.stats?.data?.btc_dominance !== undefined && marketData?.stats?.data?.btc_dominance !== null
                          ? `${parseFloat(marketData?.stats?.data?.btc_dominance).toFixed(2)}%`
                          : "0.00%"}
                      </h4>
                    </div>
                  </div>
                  <div className="coin_line">
                    <div className="imgcoin">
                      <img
                        className="img_token"
                        src="\assets\landingassets\Sol.svg"
                        alt=""
                      />
                    </div>
                    <div className="left_coin">
                      <h5 className="coin_namne">SOL</h5>
                      <h4 className="coin_percent">
                        {marketData?.stats?.data?.sol_dominance !== undefined && marketData?.stats?.data?.sol_dominance !== null
                          ? `${parseFloat(marketData?.stats?.data?.sol_dominance).toFixed(2)}%`
                          : "0.00%"}
                      </h4>
                    </div>
                  </div>
                  <div className="coin_line">
                    <div className="imgcoin">
                      <img
                        className="img_token"
                        src="\assets\landingassets\others.svg"
                        alt=""
                      />
                    </div>
                    <div className="left_coin">
                      <h5 className="coin_namne">Others</h5>
                      <h4 className="coin_percent">
                        {marketData?.stats?.data?.others_dominance !== undefined && marketData?.stats?.data?.others_dominance !== null
                          ? `${parseFloat(marketData?.stats?.data?.others_dominance).toFixed(2)}%`
                          : "0.00%"}
                      </h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Markitcap;
