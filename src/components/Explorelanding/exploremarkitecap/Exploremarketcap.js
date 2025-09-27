import React, { useState } from "react";
import dynamic from "next/dynamic";

const GaugeChart = dynamic(() => import("react-gauge-chart"), {
  ssr: false,
});
const Exploremarketcap = () => {
  const value = 100; // yahan apna value set karo
  const percent = value / 100; // library 0 - 1 scale use karti hai
  const angle = percent * 90 - 180;
  const lineWidth = 281;
  const dotX = percent * lineWidth;
  return (
    <>
      <section className="Explore_markitcap_prnt">
        <div className="full-container">
          <div className="markit_detail_page">
            <h1 className="tagline_markitcap">
              Today's Crypto Prices by Market Cap
            </h1>
            <p className="text_marketcap_header">
              {" "}
              The global cryptocurrency market cap today is $3.96 Trillion
            </p>
            <div className="markit_main">
              <div className="markit_middle">
                <div className="header_table">
                  <h4 className="tag_table">Trending Coins</h4>{" "}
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
                <table className="tableprnt third_color_table">
                  <tbody>
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>1</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\bitcoin.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BTC</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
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
                          <h4 className="nametable"> 1.15%</h4>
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
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>4</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Bio.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BIO</h4>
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
                          <h4 className="nametable"> 3.15%</h4>
                        </div>
                      </td>
                    </tr>
                    <tr className="tablerowmain table_last_row ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>5</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Sol.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> SOL</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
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
                          {value}
                        </h2>
                        <p
                          style={{
                            fontSize: "14px",
                            fontWeight: "700",
                            color: "#7E7E7E",
                            fontFamily: "helvetica ",
                          }}
                        >
                          Neutral
                        </p>
                      </div>
                    </div>
                    <div className="right_count">
                      <div className="now_count">
                        <h4 className="tag_now">Now</h4>
                        <p className="count-result">Neutral - 47</p>
                      </div>
                      <div className="now_count">
                        <h4 className="tag_now">Yesterday</h4>
                        <p className="count-result">Neutral - 50</p>
                      </div>
                      <div className="now_count">
                        <h4 className="tag_now">Last Month</h4>
                        <p className="count-result green_color">
                          Ex. Greed - 79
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
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>1</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\bitcoin.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BTC</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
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
                          <h4 className="nametable"> 1.15%</h4>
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
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>4</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Bio.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BIO</h4>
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
                          <h4 className="nametable"> 3.15%</h4>
                        </div>
                      </td>
                    </tr>
                    <tr className="tablerowmain table_last_row ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>5</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Sol.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> SOL</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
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
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>1</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\bitcoin.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BTC</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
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
                          <h4 className="nametable"> 1.15%</h4>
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
                    <tr className="tablerowmain ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>4</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Bio.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> BIO</h4>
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
                          <h4 className="nametable"> 3.15%</h4>
                        </div>
                      </td>
                    </tr>
                    <tr className="tablerowmain table_last_row ">
                      <td className="tabledata padding_tabledata">
                        {" "}
                        <div className="innerlineone">
                          <span>5</span>
                          <div className="userprnt">
                            <div className="token_table_img">
                              <img
                                className="tableimg"
                                src="\assets\landingassets\Sol.svg"
                                alt=""
                              />{" "}
                            </div>
                          </div>
                          <h4 className="nametable"> SOL</h4>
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
                          <h4 className="nametable"> 1.15%</h4>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                      <h4 className="coin_percent">56.04%</h4>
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
                      <h4 className="coin_percent">56.04%</h4>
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
                      <h4 className="coin_percent">56.04%</h4>
                    </div>
                  </div>
                </div>
              </div>
              <div className="season_div">
                <div className="name_tag">
                  <div className="user_detail">
                    <div className="profile_img">
                      <img
                        className="profile_img_tag"
                        src="\assets\profiles\profile__img.svg"
                        alt=""
                      />
                    </div>
                    <h5 className="tag_name">R.G.rhodes</h5>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="11"
                      height="10"
                      viewBox="0 0 11 10"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_624_41880)">
                        <path
                          d="M1.43018 3.30789C1.35722 2.97913 1.36843 2.63726 1.46275 2.31398C1.55707 1.9907 1.73146 1.69648 1.96975 1.45859C2.20804 1.22071 2.50251 1.04687 2.82586 0.953187C3.1492 0.859504 3.49096 0.849013 3.81945 0.922687C4.00025 0.639813 4.24932 0.407022 4.5437 0.245771C4.83808 0.0845209 5.16831 0 5.50393 0C5.83955 0 6.16978 0.0845209 6.46416 0.245771C6.75854 0.407022 7.00761 0.639813 7.18841 0.922687C7.51739 0.848693 7.85974 0.859136 8.1836 0.953047C8.50747 1.04696 8.80233 1.22128 9.04076 1.45981C9.2792 1.69834 9.45346 1.99332 9.54733 2.31731C9.6412 2.6413 9.65164 2.98378 9.57768 3.31289C9.86044 3.49376 10.0931 3.74293 10.2543 4.03743C10.4155 4.33193 10.5 4.66228 10.5 4.99804C10.5 5.3338 10.4155 5.66415 10.2543 5.95865C10.0931 6.25315 9.86044 6.50232 9.57768 6.68319C9.65132 7.0118 9.64083 7.35369 9.54719 7.67717C9.45354 8.00064 9.27977 8.29523 9.04198 8.53361C8.80419 8.77199 8.51009 8.94645 8.18693 9.04081C7.86378 9.13517 7.52205 9.14638 7.19341 9.07339C7.01285 9.35735 6.76358 9.59114 6.46869 9.75311C6.17381 9.91508 5.84284 10 5.50643 10C5.17002 10 4.83905 9.91508 4.54416 9.75311C4.24928 9.59114 4.00001 9.35735 3.81945 9.07339C3.49096 9.14707 3.1492 9.13658 2.82586 9.04289C2.50251 8.94921 2.20804 8.77537 1.96975 8.53749C1.73146 8.2996 1.55707 8.00538 1.46275 7.6821C1.36843 7.35882 1.35722 7.01695 1.43018 6.68819C1.14525 6.50779 0.910548 6.25824 0.747916 5.96273C0.585283 5.66723 0.5 5.33537 0.5 4.99804C0.5 4.66071 0.585283 4.32885 0.747916 4.03335C0.910548 3.73784 1.14525 3.48829 1.43018 3.30789Z"
                          fill="#6B6B6B"
                        />
                        <path
                          d="M3.35693 4.99998L4.78551 6.42855L7.64265 3.57141"
                          stroke="#CECECE"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_624_41880">
                          <rect
                            width="10"
                            height="10"
                            fill="white"
                            transform="translate(0.5)"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                  <div className="movethe_data">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M7.5 9L4.5 6L7.5 3"
                        stroke="#ACACAC"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M4.5 9L7.5 6L4.5 3"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <p className="text_move_data">
                  Ethereum’s Short-Term Pain Could Spark its Biggest Rally Yet
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Exploremarketcap;
