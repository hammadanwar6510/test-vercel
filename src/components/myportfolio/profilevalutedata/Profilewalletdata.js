import AssetsChart from "@/components/walletanalysis/walletassets/AssetsChart";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import useMarketcapData from "../../../hooks/generichooks/useMarketCapData";
import Dropdown from "react-bootstrap/Dropdown";
import ProgressBar from "react-bootstrap/ProgressBar";
import { Offcanvas } from "react-bootstrap";
const Profilewalletdata = () => {
  const value = 100; // yahan apna value set karo
  const percent = value / 100;
  const angle = percent * 90 - 180;
  const lineWidth = 138;
  const dotX = percent * lineWidth;

  const { marketData, error, loading } = useMarketcapData();
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [show1, setShow1] = useState(false);

  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  return (
    <>
      <section className="assetswallet profilewallet_data_wallet">
        <div className="profilewallet_data_container">
          <div className="assets_inner_main">
            <div className="header_cnt_assets">
              <div className="assets_header_left">
                <div className="img_user_assets">
                  <img
                    className="img_user_profile"
                    src=" \assets\valuteanalysis\profileAssets.svg"
                    alt=""
                  />
                </div>
                <p className="text_valute">0x4838...D5f97</p>
                <div className="copy-btn">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_624_34797)">
                      <path
                        d="M10.5 4H5.5C4.94772 4 4.5 4.44772 4.5 5V10C4.5 10.5523 4.94772 11 5.5 11H10.5C11.0523 11 11.5 10.5523 11.5 10V5C11.5 4.44772 11.0523 4 10.5 4Z"
                        stroke="#B8B8B8"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M2.5 8C1.95 8 1.5 7.55 1.5 7V2C1.5 1.45 1.95 1 2.5 1H7.5C8.05 1 8.5 1.45 8.5 2"
                        stroke="#B8B8B8"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_624_34797">
                        <rect
                          width="12"
                          height="12"
                          fill="white"
                          transform="translate(0.5)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
              <div className="assets_header_right">
                <button className="add_transaction">Add Transaction</button>
                <div className="export_file">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M7 8.75V1.75"
                      stroke="#0070C5"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M12.25 8.75V11.0833C12.25 11.3928 12.1271 11.6895 11.9083 11.9083C11.6895 12.1271 11.3928 12.25 11.0833 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V8.75"
                      stroke="#0070C5"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M4.08301 5.83334L6.99967 8.75001L9.91634 5.83334"
                      stroke="#0070C5"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <p className="text_whishlist">Export</p>
                </div>
                <div className="three_dot_svg">
                  <img
                    className="svg_three_dot"
                    src="\assets\profiles\threedotsvg.svg"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className="chart_main_assets">
              <div className="chart_assets_left">
                <span className="value_assets">Total Value</span>
                <h3 className="values_assets_num">$90,658.99</h3>
                <div className="asstes_up">
                  <p className="value">+$336,688.04</p>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="8"
                    viewBox="0 0 9 8"
                    fill="none"
                  >
                    <path
                      d="M7.17707 5.32312L4.67707 2.82312C4.65385 2.79988 4.62628 2.78144 4.59593 2.76886C4.56558 2.75628 4.53305 2.7498 4.5002 2.7498C4.46734 2.7498 4.43481 2.75628 4.40446 2.76886C4.37411 2.78144 4.34654 2.79988 4.32332 2.82312L1.82332 5.32312C1.78832 5.35809 1.76448 5.40265 1.75481 5.45117C1.74515 5.49969 1.7501 5.54999 1.76904 5.5957C1.78798 5.6414 1.82005 5.68046 1.8612 5.70793C1.90235 5.7354 1.95072 5.75004 2.0002 5.75H7.0002C7.04967 5.75004 7.09804 5.7354 7.13919 5.70793C7.18034 5.68046 7.21241 5.6414 7.23135 5.5957C7.25029 5.54999 7.25524 5.49969 7.24558 5.45117C7.23592 5.40265 7.21207 5.35809 7.17707 5.32312Z"
                      fill="#464646"
                    />
                  </svg>

                  <p className="value">+$336,688.04</p>
                </div>
                <p className="text_bar_assets">Assets Distribution</p>
                <div className="progressbar_inner">
                  <ProgressBar>
                    <ProgressBar now={60} variant="Primary Blue" key={1} />{" "}
                    {/* Blue */}
                    <ProgressBar
                      now={40}
                      variant="rgba(0, 112, 197, 0.80)"
                      key={2}
                    />{" "}
                    {/* Red */}
                    <ProgressBar
                      now={30}
                      style={{ backgroundColor: "rgba(0, 112, 197, 0.50)" }}
                      key={2}
                    />
                    <ProgressBar
                      now={30}
                      style={{ backgroundColor: "rgba(0, 112, 197, 0.20)" }}
                      key={3}
                    />
                  </ProgressBar>
                </div>

                <div className="assest_name">
                  <div className="firstname_assets">
                    <div className="tag_assets">
                      <h4 className="nameassets">MAGA</h4>
                      <p className="percent_assets">71.2%</p>
                    </div>
                    <div className="token_img_prnt">
                      <img
                        className="token_icon_assets"
                        src="\assets\crypto\btc.svg"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="firstname_assets">
                    <div className="tag_assets">
                      <h4 className="nameassets">ETH</h4>
                      <p className="percent_assets">19.2%</p>
                    </div>
                    <div className="token_img_prnt">
                      <img
                        className="token_icon_assets"
                        src="\assets\crypto\eth.svg"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="firstname_assets">
                    <div className="tag_assets">
                      <h4 className="nameassets">BNB</h4>
                      <p className="percent_assets">5.2%</p>
                    </div>
                    <div className="token_img_prnt">
                      <img
                        className="token_icon_assets"
                        src="\assets\crypto\bnb.svg"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="firstname_assets">
                    <div className="tag_assets">
                      <h4 className="nameassets">MAGA</h4>
                      <p className="percent_assets">71.2%</p>
                    </div>
                    <div className="img_over">
                      <div className="token_img_prnt img_postion_token">
                        <img
                          className="token_icon_assets"
                          src="\assets\crypto\btc.svg"
                          alt=""
                        />
                      </div>
                      <div className="token_img_prnt img_postion_token_sec">
                        <img
                          className="token_icon_assets"
                          src="\assets\crypto\btc.svg"
                          alt=""
                        />
                      </div>
                      <div className="token_img_prnt img_postion_token_third ">
                        <img
                          className="token_icon_assets"
                          src="\assets\crypto\btc.svg"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="chart_assets_left">
                <AssetsChart />
              </div>
              <div className="markit_leftsss">
                <div className="season_div">
                  <div className="coin_name">
                    <h5 className="alt_season">DiversiMeter</h5>
                  </div>
                  <div className="tag_count">
                    <h4 className="count_div">
                      Medium Risk{" "}
                      <span>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <g clip-path="url(#clip0_624_23649)">
                            <path
                              d="M6 11C8.76142 11 11 8.76142 11 6C11 3.23858 8.76142 1 6 1C3.23858 1 1 3.23858 1 6C1 8.76142 3.23858 11 6 11Z"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M6 8V6"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M6 4H6.00583"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_624_23649">
                              <rect width="12" height="12" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>
                    </h4>
                    <div className="tag_line_prnt">
                      <p className="bitcoin">Low Risk</p>
                      <p className="bitcoin">High Risk</p>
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
                                "linear-gradient(90deg, #0070C5, rgba(0, 112, 197, 0.80), rgba(0, 112, 197, 0.60), rgba(0, 112, 197, 0.30))",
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
                <div className="season_div ">
                  <div className="coin_name coin_name_sec">
                    <h5 className="alt_season">Portfolio Health</h5>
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
                    <img
                      className=""
                      src="\assets\coindetail\meter_svg.svg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ai_summery">
            <div className="left_ai_summery">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M4.59661 1.70184C4.48369 1.47598 4.25284 1.33331 4.00033 1.33331C3.74781 1.33331 3.51697 1.47598 3.40404 1.70184L3.1349 2.24013C2.91863 2.67266 2.87012 2.75205 2.81125 2.81091C2.75239 2.86977 2.67301 2.91829 2.24047 3.13455L1.70219 3.40369C1.47633 3.51662 1.33366 3.74747 1.33366 3.99998C1.33366 4.25249 1.47633 4.48334 1.70219 4.59627L2.24047 4.86541C2.67301 5.08167 2.75239 5.13019 2.81125 5.18905C2.87012 5.24791 2.91863 5.3273 3.1349 5.75983L3.40404 6.29812C3.51697 6.52398 3.74781 6.66665 4.00033 6.66665C4.25284 6.66665 4.48369 6.52398 4.59661 6.29812L4.86575 5.75983C5.08202 5.3273 5.13053 5.24791 5.1894 5.18905C5.24826 5.13019 5.32765 5.08167 5.76018 4.86541L6.29847 4.59627C6.52433 4.48334 6.66699 4.25249 6.66699 3.99998C6.66699 3.74747 6.52433 3.51662 6.29847 3.40369L5.76018 3.13455C5.32765 2.91829 5.24826 2.86977 5.1894 2.81091C5.13053 2.75205 5.08202 2.67266 4.86575 2.24013L4.59661 1.70184ZM11.2633 3.03517C11.1503 2.80931 10.9195 2.66665 10.667 2.66665C10.4145 2.66665 10.1837 2.80931 10.0707 3.03517L9.53239 4.11175C9.11913 4.93831 8.97213 5.21472 8.76026 5.42658C8.54839 5.63843 8.27199 5.78546 7.44539 6.19874L6.36885 6.73705C6.14299 6.84998 6.00033 7.08078 6.00033 7.33331C6.00033 7.58585 6.14299 7.81665 6.36885 7.92958L7.44539 8.46791C8.27199 8.88118 8.54839 9.02818 8.76026 9.24005C8.97213 9.45191 9.11913 9.72831 9.53239 10.5549L10.0707 11.6314C10.1837 11.8573 10.4145 12 10.667 12C10.9195 12 11.1503 11.8573 11.2633 11.6314L11.8016 10.5549C12.2149 9.72831 12.3619 9.45191 12.5737 9.24005C12.7856 9.02818 13.062 8.88118 13.8886 8.46791L14.9651 7.92958C15.191 7.81665 15.3337 7.58585 15.3337 7.33331C15.3337 7.08078 15.191 6.84998 14.9651 6.73705L13.8886 6.19874C13.062 5.78546 12.7856 5.63843 12.5737 5.42658C12.3619 5.21472 12.2149 4.93831 11.8016 4.11175L11.2633 3.03517ZM4.59661 8.36851C4.48369 8.14265 4.25284 7.99998 4.00033 7.99998C3.74781 7.99998 3.51697 8.14265 3.40404 8.36851L3.3102 8.55618C2.89691 9.38278 2.74989 9.65918 2.53803 9.87105C2.32618 10.0828 2.04977 10.2299 1.2232 10.6432L1.03552 10.737C0.809659 10.85 0.666992 11.0808 0.666992 11.3333C0.666992 11.5858 0.809659 11.8166 1.03552 11.9296L1.2232 12.0234C2.04977 12.4367 2.32618 12.5838 2.53803 12.7956C2.74989 13.0074 2.89691 13.2838 3.3102 14.1104L3.40404 14.2981C3.51697 14.524 3.74781 14.6666 4.00033 14.6666C4.25284 14.6666 4.48369 14.524 4.59661 14.2981L4.69045 14.1104C5.10374 13.2838 5.25076 13.0074 5.46262 12.7956C5.67447 12.5838 5.95088 12.4367 6.77746 12.0234L6.96513 11.9296C7.19099 11.8166 7.33366 11.5858 7.33366 11.3333C7.33366 11.0808 7.19099 10.85 6.96513 10.737L6.77746 10.6432C5.95088 10.2299 5.67447 10.0828 5.46262 9.87105C5.25076 9.65918 5.10374 9.38278 4.69045 8.55618L4.59661 8.36851Z"
                  fill="#141519"
                />
              </svg>
              <div className="text_ai_summery">
                <h4 className="header_aisummery">AI Summary</h4>
                <p className="text_ai_summery_cnt">
                  Your portfolio is currently balanced at a medium risk level,
                  with a strong base in Bitcoin (BTC) making up the majority of
                  your holdings. Alongside BTC, you hold a mix of Ethereum
                  (ETH), Solana (SOL), and Polygon (MATIC), which diversify your
                  exposure across leading smart contract platforms.
                </p>
              </div>
            </div>
            <button
              onClick={handleShow1}
              className="button_learn_more_ai_summery"
            >
              Learn More
            </button>
          </div>
        </div>
      </section>
      <div className="profile">
        <Offcanvas
          className="profileoffcanvas"
          placement="end"
          show={show}
          onHide={() => setShow(false)}
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <div className="header__container">
                <h3>Time to Sell</h3>
              </div>
              <svg
                onClick={handleClose}
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M12.75 9H2.25"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.25 13.5L12.75 9L8.25 4.5"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.75 3.75V14.25"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className="container__prnt_Summery">
              <div className="ai_summer_offcanvas">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.59661 1.70202C4.48369 1.47616 4.25284 1.3335 4.00033 1.3335C3.74781 1.3335 3.51697 1.47616 3.40404 1.70202L3.1349 2.24031C2.91863 2.67284 2.87012 2.75223 2.81125 2.81109C2.75239 2.86996 2.67301 2.91847 2.24047 3.13474L1.70219 3.40388C1.47633 3.5168 1.33366 3.74765 1.33366 4.00016C1.33366 4.25268 1.47633 4.48352 1.70219 4.59645L2.24047 4.86559C2.67301 5.08186 2.75239 5.13037 2.81125 5.18924C2.87012 5.2481 2.91863 5.32748 3.1349 5.76002L3.40404 6.2983C3.51697 6.52416 3.74781 6.66683 4.00033 6.66683C4.25284 6.66683 4.48369 6.52416 4.59661 6.2983L4.86575 5.76002C5.08202 5.32748 5.13053 5.2481 5.1894 5.18924C5.24826 5.13037 5.32765 5.08186 5.76018 4.86559L6.29847 4.59645C6.52433 4.48352 6.66699 4.25268 6.66699 4.00016C6.66699 3.74765 6.52433 3.5168 6.29847 3.40388L5.76018 3.13474C5.32765 2.91847 5.24826 2.86996 5.1894 2.81109C5.13053 2.75223 5.08202 2.67284 4.86575 2.24031L4.59661 1.70202ZM11.2633 3.03536C11.1503 2.8095 10.9195 2.66683 10.667 2.66683C10.4145 2.66683 10.1837 2.8095 10.0707 3.03536L9.53239 4.11193C9.11913 4.9385 8.97213 5.2149 8.76026 5.42676C8.54839 5.63862 8.27199 5.78564 7.44539 6.19892L6.36885 6.73723C6.14299 6.85016 6.00033 7.08096 6.00033 7.3335C6.00033 7.58603 6.14299 7.81683 6.36885 7.92976L7.44539 8.4681C8.27199 8.88136 8.54839 9.02836 8.76026 9.24023C8.97213 9.4521 9.11913 9.7285 9.53239 10.5551L10.0707 11.6316C10.1837 11.8575 10.4145 12.0002 10.667 12.0002C10.9195 12.0002 11.1503 11.8575 11.2633 11.6316L11.8016 10.5551C12.2149 9.7285 12.3619 9.4521 12.5737 9.24023C12.7856 9.02836 13.062 8.88136 13.8886 8.4681L14.9651 7.92976C15.191 7.81683 15.3337 7.58603 15.3337 7.3335C15.3337 7.08096 15.191 6.85016 14.9651 6.73723L13.8886 6.19892C13.062 5.78564 12.7856 5.63862 12.5737 5.42676C12.3619 5.2149 12.2149 4.9385 11.8016 4.11193L11.2633 3.03536ZM4.59661 8.3687C4.48369 8.14283 4.25284 8.00016 4.00033 8.00016C3.74781 8.00016 3.51697 8.14283 3.40404 8.3687L3.3102 8.55636C2.89691 9.38296 2.74989 9.65936 2.53803 9.87123C2.32618 10.083 2.04977 10.2301 1.2232 10.6434L1.03552 10.7372C0.809659 10.8502 0.666992 11.081 0.666992 11.3335C0.666992 11.586 0.809659 11.8168 1.03552 11.9298L1.2232 12.0236C2.04977 12.4369 2.32618 12.584 2.53803 12.7958C2.74989 13.0076 2.89691 13.284 3.3102 14.1106L3.40404 14.2983C3.51697 14.5242 3.74781 14.6668 4.00033 14.6668C4.25284 14.6668 4.48369 14.5242 4.59661 14.2983L4.69045 14.1106C5.10374 13.284 5.25076 13.0076 5.46262 12.7958C5.67447 12.584 5.95088 12.4369 6.77746 12.0236L6.96513 11.9298C7.19099 11.8168 7.33366 11.586 7.33366 11.3335C7.33366 11.081 7.19099 10.8502 6.96513 10.7372L6.77746 10.6434C5.95088 10.2301 5.67447 10.083 5.46262 9.87123C5.25076 9.65936 5.10374 9.38296 4.69045 8.55636L4.59661 8.3687Z"
                      fill="#141519"
                    />
                  </svg>
                </span>
                <h5 className="text_summery">AI Market Alert</h5>
                <p className="detail_ai">
                  It may be a good time to sell Bitcoin (BTC). Recent market
                  data shows BTC facing strong resistance at current levels,
                  with declining trading volume and weakening momentum. If the
                  trend continues, a potential short-term pullback could reduce
                  gains. Locking in profits now could help protect your
                  portfolio from downside risk.
                </p>
              </div>
              <div className="news_prnt">
                <h3 className="news_header">News</h3>
                <div className="news_chld">
                  <div className="img_news_prnt">
                    <img
                      className="img_news"
                      src="\assets\img_news.svg"
                      alt=""
                    />
                  </div>
                  <div className="text_prnt">
                    <h4 className="text_news">Whales Move BTC to Exchanges</h4>
                    <p className="text_chld_news">
                      On-chain data reveals large wallet holders transferring
                      Bitcoin to exchanges, a signal often linked to upcoming
                      sell pressure and potential market pullbacks.
                    </p>
                  </div>
                </div>
                <div className="news_chld">
                  <div className="img_news_prnt">
                    <img
                      className="img_news"
                      src="\assets\img_news.svg"
                      alt=""
                    />
                  </div>
                  <div className="text_prnt">
                    <h4 className="text_news">Whales Move BTC to Exchanges</h4>
                    <p className="text_chld_news">
                      On-chain data reveals large wallet holders transferring
                      Bitcoin to exchanges, a signal often linked to upcoming
                      sell pressure and potential market pullbacks.
                    </p>
                  </div>
                </div>
                <div className="news_chld">
                  <div className="img_news_prnt">
                    <img
                      className="img_news"
                      src="\assets\img_news.svg"
                      alt=""
                    />
                  </div>
                  <div className="text_prnt">
                    <h4 className="text_news">Whales Move BTC to Exchanges</h4>
                    <p className="text_chld_news">
                      On-chain data reveals large wallet holders transferring
                      Bitcoin to exchanges, a signal often linked to upcoming
                      sell pressure and potential market pullbacks.
                    </p>
                  </div>
                </div>
                <div className="news_chld">
                  <div className="img_news_prnt">
                    <img
                      className="img_news"
                      src="\assets\img_news.svg"
                      alt=""
                    />
                  </div>
                  <div className="text_prnt">
                    <h4 className="text_news">Whales Move BTC to Exchanges</h4>
                    <p className="text_chld_news">
                      On-chain data reveals large wallet holders transferring
                      Bitcoin to exchanges, a signal often linked to upcoming
                      sell pressure and potential market pullbacks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
        <Offcanvas
          className="profileoffcanvas"
          placement="end"
          show={show1}
          onHide={() => setShow1(false)}
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>
              <div className="header__container">
                <h3>AI Summary</h3>
              </div>
              <svg
                onClick={handleClose1}
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
              >
                <path
                  d="M12.75 9H2.25"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M8.25 13.5L12.75 9L8.25 4.5"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M15.75 3.75V14.25"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body>
            <div className="container__prnt_Summery">
              <div className="ai_summer_offcanvas">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4.59661 1.70202C4.48369 1.47616 4.25284 1.3335 4.00033 1.3335C3.74781 1.3335 3.51697 1.47616 3.40404 1.70202L3.1349 2.24031C2.91863 2.67284 2.87012 2.75223 2.81125 2.81109C2.75239 2.86996 2.67301 2.91847 2.24047 3.13474L1.70219 3.40388C1.47633 3.5168 1.33366 3.74765 1.33366 4.00016C1.33366 4.25268 1.47633 4.48352 1.70219 4.59645L2.24047 4.86559C2.67301 5.08186 2.75239 5.13037 2.81125 5.18924C2.87012 5.2481 2.91863 5.32748 3.1349 5.76002L3.40404 6.2983C3.51697 6.52416 3.74781 6.66683 4.00033 6.66683C4.25284 6.66683 4.48369 6.52416 4.59661 6.2983L4.86575 5.76002C5.08202 5.32748 5.13053 5.2481 5.1894 5.18924C5.24826 5.13037 5.32765 5.08186 5.76018 4.86559L6.29847 4.59645C6.52433 4.48352 6.66699 4.25268 6.66699 4.00016C6.66699 3.74765 6.52433 3.5168 6.29847 3.40388L5.76018 3.13474C5.32765 2.91847 5.24826 2.86996 5.1894 2.81109C5.13053 2.75223 5.08202 2.67284 4.86575 2.24031L4.59661 1.70202ZM11.2633 3.03536C11.1503 2.8095 10.9195 2.66683 10.667 2.66683C10.4145 2.66683 10.1837 2.8095 10.0707 3.03536L9.53239 4.11193C9.11913 4.9385 8.97213 5.2149 8.76026 5.42676C8.54839 5.63862 8.27199 5.78564 7.44539 6.19892L6.36885 6.73723C6.14299 6.85016 6.00033 7.08096 6.00033 7.3335C6.00033 7.58603 6.14299 7.81683 6.36885 7.92976L7.44539 8.4681C8.27199 8.88136 8.54839 9.02836 8.76026 9.24023C8.97213 9.4521 9.11913 9.7285 9.53239 10.5551L10.0707 11.6316C10.1837 11.8575 10.4145 12.0002 10.667 12.0002C10.9195 12.0002 11.1503 11.8575 11.2633 11.6316L11.8016 10.5551C12.2149 9.7285 12.3619 9.4521 12.5737 9.24023C12.7856 9.02836 13.062 8.88136 13.8886 8.4681L14.9651 7.92976C15.191 7.81683 15.3337 7.58603 15.3337 7.3335C15.3337 7.08096 15.191 6.85016 14.9651 6.73723L13.8886 6.19892C13.062 5.78564 12.7856 5.63862 12.5737 5.42676C12.3619 5.2149 12.2149 4.9385 11.8016 4.11193L11.2633 3.03536ZM4.59661 8.3687C4.48369 8.14283 4.25284 8.00016 4.00033 8.00016C3.74781 8.00016 3.51697 8.14283 3.40404 8.3687L3.3102 8.55636C2.89691 9.38296 2.74989 9.65936 2.53803 9.87123C2.32618 10.083 2.04977 10.2301 1.2232 10.6434L1.03552 10.7372C0.809659 10.8502 0.666992 11.081 0.666992 11.3335C0.666992 11.586 0.809659 11.8168 1.03552 11.9298L1.2232 12.0236C2.04977 12.4369 2.32618 12.584 2.53803 12.7958C2.74989 13.0076 2.89691 13.284 3.3102 14.1106L3.40404 14.2983C3.51697 14.5242 3.74781 14.6668 4.00033 14.6668C4.25284 14.6668 4.48369 14.5242 4.59661 14.2983L4.69045 14.1106C5.10374 13.284 5.25076 13.0076 5.46262 12.7958C5.67447 12.584 5.95088 12.4369 6.77746 12.0236L6.96513 11.9298C7.19099 11.8168 7.33366 11.586 7.33366 11.3335C7.33366 11.081 7.19099 10.8502 6.96513 10.7372L6.77746 10.6434C5.95088 10.2301 5.67447 10.083 5.46262 9.87123C5.25076 9.65936 5.10374 9.38296 4.69045 8.55636L4.59661 8.3687Z"
                      fill="#141519"
                    />
                  </svg>
                </span>
                <h5 className="text_summery">AI Portfolio Summary</h5>
                <p className="detail_ai ">
                  Your portfolio currently reflects a medium-risk strategy, with
                  a strong foundation built on Bitcoin (BTC). BTC remains your
                  largest holding, providing stability and long-term growth
                  potential as a blue-chip digital asset.
                </p>
                <p className="detail_ai a">
                  Alongside BTC, you maintain exposure to Ethereum (ETH) and
                  Solana (SOL), both of which strengthen your portfolio with
                  smart contract and decentralized finance (DeFi) opportunities.
                  ETH provides reliability through its dominance in the DeFi and
                  NFT ecosystem, while SOL adds growth potential through its
                  scalability and adoption in Web3 applications.
                </p>
                <p className="detail_ai">
                  Your portfolio also includes mid-cap tokens such as Polygon
                  (MATIC) and Avalanche (AVAX). These diversify your exposure
                  into scaling solutions and high-performance blockchains,
                  offering the possibility of outsized gains but with higher
                  volatility.
                </p>
              </div>
            </div>
          </Offcanvas.Body>
        </Offcanvas>
      </div>
    </>
  );
};

export default Profilewalletdata;
