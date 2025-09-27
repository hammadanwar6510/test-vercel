import React, { useState } from "react";
import { Dropdown, Modal } from "react-bootstrap";
import ProgressBar from "react-bootstrap/ProgressBar";
import Coinchart from "../coinchart/Coinchart";
import Latestnews from "../latestnews/Latestnews";
import Coinmarkit from "../coinmarkit/Coinmarkit";

const Sidecoindetail = () => {
  const [show8, setShow8] = useState(false);
  const handleClose8 = () => setShow8(false);
  const handleShow8 = () => setShow8(true);
  const [isOpenPerf, setIsOpenPerf] = useState(false); // price_performance dropdown
  const [isOpenExpl, setIsOpenExpl] = useState(false); // explorers dropdown
  const [isOpenCommunity, setIsOpenCommunity] = useState(false); // community valute dropdown
  const [isOpenCategories, setIsOpenCategories] = useState(false); // categories dropdown
  const [isOpenValuteMenu, setIsOpenValuteMenu] = useState(false);
  return (
    <>
      <section className="coin_sidedetail">
        <div className="container_cointdetail">
          <div className="mobile_chartview">
            <Coinchart />
          </div>
          <div className="side_coindetail_container">
            <div className="coin_header_wrap">
              <div className="coin_logo_wrap">
                <div className="coin_logo_imgbox">
                  <img
                    src="\assets\landingassets\bitcoin.svg"
                    alt=""
                    className="coin_logo_img"
                  />
                </div>
                <div className="coin_title_wrap">
                  <h1 className="coin_title">
                    Bitcoin
                    <span className="coin_symbol">BTC</span>
                  </h1>
                  <div className="coin_stats_wrap">
                    <h5 className="coin_rank">Rank #01</h5>
                    <h5 className="coin_community">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        className="coin_star_icon"
                      >
                        <path
                          d="M4.80251 0.956246C4.82077 0.919355 4.84897 0.888302 4.88395 0.86659C4.91892 0.844879 4.95926 0.833374 5.00042 0.833374C5.04159 0.833374 5.08193 0.844879 5.1169 0.86659C5.15187 0.888302 5.18008 0.919355 5.19834 0.956246L6.16084 2.90583C6.22425 3.03415 6.31785 3.14517 6.4336 3.22935C6.54936 3.31354 6.68381 3.36838 6.82542 3.38916L8.97793 3.70416C9.01871 3.71007 9.05703 3.72728 9.08855 3.75383C9.12006 3.78038 9.14352 3.81523 9.15627 3.85442C9.16901 3.89361 9.17054 3.93558 9.16067 3.9756C9.1508 4.01561 9.12993 4.05206 9.10042 4.08083L7.54376 5.59666C7.4411 5.69671 7.36429 5.8202 7.31994 5.95651C7.27559 6.09282 7.26503 6.23787 7.28917 6.37916L7.65667 8.52083C7.66387 8.5616 7.65947 8.60357 7.64397 8.64195C7.62846 8.68033 7.60248 8.71358 7.56898 8.73791C7.53549 8.76224 7.49583 8.77666 7.45454 8.77954C7.41324 8.78241 7.37197 8.77362 7.33542 8.75416L5.41126 7.7425C5.28447 7.67592 5.14342 7.64114 5.00022 7.64114C4.85702 7.64114 4.71596 7.67592 4.58917 7.7425L2.66542 8.75416C2.6289 8.7735 2.58767 8.7822 2.54645 8.77927C2.50522 8.77634 2.46564 8.7619 2.43221 8.73759C2.39879 8.71328 2.37285 8.68008 2.35736 8.64176C2.34187 8.60344 2.33745 8.56154 2.34459 8.52083L2.71167 6.37958C2.73592 6.23822 2.72542 6.09308 2.68107 5.95668C2.63671 5.82029 2.55984 5.69673 2.45709 5.59666L0.900424 4.08125C0.870672 4.05251 0.849588 4.016 0.839575 3.97586C0.829563 3.93573 0.831023 3.89359 0.843791 3.85424C0.856558 3.8149 0.880119 3.77993 0.91179 3.75332C0.94346 3.72672 0.981967 3.70954 1.02292 3.70375L3.17501 3.38916C3.31678 3.36854 3.45142 3.31377 3.56733 3.22957C3.68325 3.14538 3.77697 3.03428 3.84042 2.90583L4.80251 0.956246Z"
                          fill="#B3B3B3"
                        />
                      </svg>
                      5.5M
                    </h5>
                  </div>
                </div>
              </div>
              <div className="coin_action_wrap">
                <div onClick={handleShow8} className="coin_alert_iconbox">
                  <img
                    src="\assets\coindetail\bellicon.svg"
                    alt=""
                    className="coin_alert_img"
                  />
                </div>
                <h5 className="coin_share_text">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    className="coin_share_icon"
                  >
                    <path
                      d="M7 1.16666V8.74999"
                      stroke="#616161"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.33366 3.49999L7.00033 1.16666L4.66699 3.49999"
                      stroke="#616161"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2.33301 7V11.6667C2.33301 11.9761 2.45592 12.2728 2.67472 12.4916C2.89351 12.7104 3.19026 12.8333 3.49967 12.8333H10.4997C10.8091 12.8333 11.1058 12.7104 11.3246 12.4916C11.5434 12.2728 11.6663 11.9761 11.6663 11.6667V7"
                      stroke="#616161"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Share
                </h5>
              </div>
            </div>
            <div className="coin_price">
              <h3 className="coin_price_heading">Bitcoin Price</h3>

              <div className="coin_price_change_wrap">
                <h3 className="coin_price_value">$113,752.65</h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="8"
                  height="8"
                  viewBox="0 0 8 8"
                  fill="none"
                  className="coin_price_arrow"
                >
                  <path
                    d="M6.67707 5.32331L4.17707 2.82331C4.15385 2.80006 4.12628 2.78162 4.09593 2.76904C4.06558 2.75646 4.03305 2.74999 4.0002 2.74999C3.96734 2.74999 3.93481 2.75646 3.90446 2.76904C3.87411 2.78162 3.84654 2.80006 3.82332 2.82331L1.32332 5.32331C1.28832 5.35827 1.26448 5.40284 1.25481 5.45136C1.24515 5.49988 1.2501 5.55017 1.26904 5.59588C1.28798 5.64159 1.32005 5.68065 1.3612 5.70811C1.40235 5.73558 1.45072 5.75022 1.5002 5.75018H6.5002C6.54967 5.75022 6.59804 5.73558 6.63919 5.70811C6.68034 5.68065 6.71241 5.64159 6.73135 5.59588C6.75029 5.55017 6.75524 5.49988 6.74558 5.45136C6.73592 5.40284 6.71207 5.35827 6.67707 5.32331Z"
                    fill="#16C784"
                  />
                </svg>
                <h5 className="coin_price_percent">1.05% (24H)</h5>
              </div>

              <div className="coin_price_detail_wrap">
                <div className="coin_price_detail_inner">
                  <h4 className="coin_price_detail_label">Price in BTC</h4>
                  <div className="coin_price_detail_value_wrap">
                    <h4 className="coin_price_btc">₿1</h4>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="9"
                      viewBox="0 0 8 9"
                      fill="none"
                      className="coin_price_btc_arrow"
                    >
                      <path
                        d="M6.67707 5.82331L4.17707 3.32331C4.15385 3.30006 4.12628 3.28162 4.09593 3.26904C4.06558 3.25646 4.03305 3.24999 4.0002 3.24999C3.96734 3.24999 3.93481 3.25646 3.90446 3.26904C3.87411 3.28162 3.84654 3.30006 3.82332 3.32331L1.32332 5.82331C1.28832 5.85827 1.26448 5.90284 1.25481 5.95136C1.24515 5.99988 1.2501 6.05017 1.26904 6.09588C1.28798 6.14159 1.32005 6.18065 1.3612 6.20811C1.40235 6.23558 1.45072 6.25022 1.5002 6.25018H6.5002C6.54967 6.25022 6.59804 6.23558 6.63919 6.20811C6.68034 6.18065 6.71241 6.14159 6.73135 6.09588C6.75029 6.05017 6.75524 5.99988 6.74558 5.95136C6.73592 5.90284 6.71207 5.85827 6.67707 5.82331Z"
                        fill="#16C784"
                      />
                    </svg>
                    <h6 className="coin_price_btc_percent">1.05%</h6>
                  </div>
                </div>
                <div className="coin_price_detail_inner">
                  <h4 className="coin_price_detail_label">Price in BTC</h4>
                  <div className="coin_price_detail_value_wrap">
                    <h4 className="coin_price_btc">₿1</h4>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="9"
                      viewBox="0 0 8 9"
                      fill="none"
                      className="coin_price_btc_arrow"
                    >
                      <path
                        d="M6.67707 5.82331L4.17707 3.32331C4.15385 3.30006 4.12628 3.28162 4.09593 3.26904C4.06558 3.25646 4.03305 3.24999 4.0002 3.24999C3.96734 3.24999 3.93481 3.25646 3.90446 3.26904C3.87411 3.28162 3.84654 3.30006 3.82332 3.32331L1.32332 5.82331C1.28832 5.85827 1.26448 5.90284 1.25481 5.95136C1.24515 5.99988 1.2501 6.05017 1.26904 6.09588C1.28798 6.14159 1.32005 6.18065 1.3612 6.20811C1.40235 6.23558 1.45072 6.25022 1.5002 6.25018H6.5002C6.54967 6.25022 6.59804 6.23558 6.63919 6.20811C6.68034 6.18065 6.71241 6.14159 6.73135 6.09588C6.75029 6.05017 6.75524 5.99988 6.74558 5.95136C6.73592 5.90284 6.71207 5.85827 6.67707 5.82331Z"
                        fill="#16C784"
                      />
                    </svg>
                    <h6 className="coin_price_btc_percent">1.05%</h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="movment_cards">
              <div className="movment_card">
                <div className="movment_card_content">
                  <h6 className="movment_card_title">Market Cap</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">$2.26T</h5>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                      className="movment_card_arrow"
                    >
                      <path
                        d="M6.67707 5.32331L4.17707 2.82331C4.15385 2.80006 4.12628 2.78162 4.09593 2.76904C4.06558 2.75646 4.03305 2.74999 4.0002 2.74999C3.96734 2.74999 3.93481 2.75646 3.90446 2.76904C3.87411 2.78162 3.84654 2.80006 3.82332 2.82331L1.32332 5.32331C1.28832 5.35827 1.26448 5.40284 1.25481 5.45136C1.24515 5.49988 1.2501 5.55017 1.26904 5.59588C1.28798 5.64159 1.32005 5.68065 1.3612 5.70811C1.40235 5.73558 1.45072 5.75022 1.5002 5.75018H6.5002C6.54967 5.75022 6.59804 5.73558 6.63919 5.70811C6.68034 5.68065 6.71241 5.64159 6.73135 5.59588C6.75029 5.55017 6.75524 5.49988 6.74558 5.45136C6.73592 5.40284 6.71207 5.35827 6.67707 5.32331Z"
                        fill="#16C784"
                      />
                    </svg>
                    <h6 className="movment_card_percent">1.53%</h6>
                  </div>
                </div>
                <div className="movment_card_content">
                  <h6 className="movment_card_title">Volume (24h)</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">$72.13B</h5>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="8"
                      height="8"
                      viewBox="0 0 8 8"
                      fill="none"
                      className="movment_card_arrow"
                    >
                      <path
                        d="M6.67707 5.32331L4.17707 2.82331C4.15385 2.80006 4.12628 2.78162 4.09593 2.76904C4.06558 2.75646 4.03305 2.74999 4.0002 2.74999C3.96734 2.74999 3.93481 2.75646 3.90446 2.76904C3.87411 2.78162 3.84654 2.80006 3.82332 2.82331L1.32332 5.32331C1.28832 5.35827 1.26448 5.40284 1.25481 5.45136C1.24515 5.49988 1.2501 5.55017 1.26904 5.59588C1.28798 5.64159 1.32005 5.68065 1.3612 5.70811C1.40235 5.73558 1.45072 5.75022 1.5002 5.75018H6.5002C6.54967 5.75022 6.59804 5.73558 6.63919 5.70811C6.68034 5.68065 6.71241 5.64159 6.73135 5.59588C6.75029 5.55017 6.75524 5.49988 6.74558 5.45136C6.73592 5.40284 6.71207 5.35827 6.67707 5.32331Z"
                        fill="#16C784"
                      />
                    </svg>
                    <h6 className="movment_card_percent">1.53%</h6>
                  </div>
                </div>
              </div>
              <div className="movment_card">
                <div className="movment_card_content">
                  <h6 className="movment_card_title">FDV</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">$2.38T</h5>
                  </div>
                </div>
                <div className="movment_card_content">
                  <h6 className="movment_card_title">Vol/Mkt Cap (24h)</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">3.18%</h5>
                  </div>
                </div>
              </div>
              <div className="movment_card">
                <div className="movment_card_content">
                  <h6 className="movment_card_title">Max. supply</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">21M BTC</h5>
                  </div>
                </div>
                <div className="movment_card_content">
                  <h6 className="movment_card_title">Circulating supply</h6>
                  <div className="movment_card_value_wrap">
                    <h5 className="movment_card_value">19.9M BT</h5>
                  </div>
                </div>
              </div>
            </div>
            <div className="price_performance">
              <div className="price_performance_header">
                <h4 className="price_performance_title">Price Performance</h4>
                <Dropdown
                  onToggle={(nextShow) => setIsOpenPerf(nextShow)}
                  className="price_performance_dropdown"
                >
                  <Dropdown.Toggle
                    variant="success"
                    id="dropdown-basic"
                    className="price_performance_dropdown_toggle"
                  >
                    <span className="price_performance_dropdown_text">24H</span>
                    <svg
                      className={`price_performance_dropdown_arrow ${
                        isOpenPerf ? "rotate" : ""
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="12"
                      viewBox="0 0 13 12"
                      fill="none"
                    >
                      <path
                        d="M3.5 4.5L6.5 7.5L9.5 4.5"
                        stroke="#141519"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Dropdown.Toggle>

                  <Dropdown.Menu className="price_performance_dropdown_menu">
                    <Dropdown.Item
                      href="#/action-1"
                      className="price_performance_dropdown_item"
                    >
                      30D
                    </Dropdown.Item>
                    <Dropdown.Item
                      href="#/action-2"
                      className="price_performance_dropdown_item"
                    >
                      4H
                    </Dropdown.Item>
                    <Dropdown.Item
                      href="#/action-3"
                      className="price_performance_dropdown_item"
                    >
                      15m
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

              <div className="price_performance_high_wrap">
                <h5 className="price_performance_high">
                  <span className="price_performance_high_label">High:</span>
                  $115,906.09
                </h5>
                <h5 className="price_performance_high">
                  <span className="price_performance_high_label">Low:</span>
                  $112,578.67
                </h5>
              </div>

              <ProgressBar now={60} className="price_performance_progressbar" />

              <div className="price_performance_ath_wrap">
                <h6 className="price_performance_ath_title">All-Time High</h6>
                <div className="price_performance_ath_value_wrap">
                  <h5 className="price_performance_ath_value">$124,128</h5>
                </div>
              </div>
              <div className="price_performance_ath_wrap">
                <h6 className="price_performance_ath_title">All-Time Low</h6>
                <div className="price_performance_ath_value_wrap">
                  <h5 className="price_performance_ath_value">$67.81</h5>
                </div>
              </div>
              <div className="price_performance_ath_wrap">
                <h6 className="price_performance_ath_title">
                  From All-Time High
                </h6>
                <div className="price_performance_ath_value_wrap">
                  <h5 className="price_performance_ath_value">$13,164.56</h5>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    fill="none"
                    className="price_performance_ath_arrow"
                  >
                    <path
                      d="M6.67707 3.17688L4.17707 5.67688C4.15385 5.70012 4.12628 5.71856 4.09593 5.73114C4.06558 5.74372 4.03305 5.7502 4.0002 5.7502C3.96734 5.7502 3.93481 5.74372 3.90446 5.73114C3.87411 5.71856 3.84654 5.70012 3.82332 5.67688L1.32332 3.17688C1.28832 3.14191 1.26448 3.09735 1.25481 3.04883C1.24515 3.00031 1.2501 2.95001 1.26904 2.9043C1.28798 2.8586 1.32005 2.81954 1.3612 2.79207C1.40235 2.7646 1.45072 2.74996 1.5002 2.75H6.5002C6.54967 2.74996 6.59804 2.7646 6.63919 2.79207C6.68034 2.81954 6.71241 2.8586 6.73135 2.9043C6.75029 2.95001 6.75524 3.00031 6.74558 3.04883C6.73592 3.09735 6.71207 3.14191 6.67707 3.17688Z"
                      fill="#EA3943"
                    />
                  </svg>
                  <h6 className="price_performance_ath_percent">11.01%</h6>
                </div>
              </div>
              <div className="price_performance_ath_wrap">
                <h6 className="price_performance_ath_title">
                  From All-Time Low
                </h6>
                <div className="price_performance_ath_value_wrap">
                  <h5 className="price_performance_ath_value">$111,292.50</h5>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="8"
                    height="8"
                    viewBox="0 0 8 8"
                    fill="none"
                  >
                    <path
                      d="M6.67707 5.32331L4.17707 2.82331C4.15385 2.80006 4.12628 2.78162 4.09593 2.76904C4.06558 2.75646 4.03305 2.74999 4.0002 2.74999C3.96734 2.74999 3.93481 2.75646 3.90446 2.76904C3.87411 2.78162 3.84654 2.80006 3.82332 2.82331L1.32332 5.32331C1.28832 5.35827 1.26448 5.40284 1.25481 5.45136C1.24515 5.49988 1.2501 5.55017 1.26904 5.59588C1.28798 5.64159 1.32005 5.68065 1.3612 5.70811C1.40235 5.73558 1.45072 5.75022 1.5002 5.75018H6.5002C6.54967 5.75022 6.59804 5.73558 6.63919 5.70811C6.68034 5.68065 6.71241 5.64159 6.73135 5.59588C6.75029 5.55017 6.75524 5.49988 6.74558 5.45136C6.73592 5.40284 6.71207 5.35827 6.67707 5.32331Z"
                      fill="#16C784"
                    />
                  </svg>
                  <h6 className="price_performance_ath_percent green">
                    228.77M%
                  </h6>
                </div>
              </div>
            </div>
            <div className="user_conection">
              <div className="user_conection_item">
                <h5 className="user_conection_label">Website</h5>
                <h6 className="user_conection_value">
                  bitcoin.org
                  <svg
                    className="user_conection_icon"
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g
                      className="user_conection_icon_group"
                      clip-path="url(#clip0_624_27626)"
                    >
                      <path
                        className="user_conection_icon_path1"
                        d="M8.75 5.41667V7.91667C8.75 8.13768 8.6622 8.34964 8.50592 8.50592C8.34964 8.6622 8.13768 8.75 7.91667 8.75H2.08333C1.86232 8.75 1.65036 8.6622 1.49408 8.50592C1.3378 8.34964 1.25 8.13768 1.25 7.91667V2.08333C1.25 1.86232 1.3378 1.65036 1.49408 1.49408C1.65036 1.3378 1.86232 1.25 2.08333 1.25H4.58333"
                        stroke="black"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        className="user_conection_icon_path2"
                        d="M8.75 1.25L5 5"
                        stroke="black"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        className="user_conection_icon_path3"
                        d="M6.25 1.25H8.75V3.75"
                        stroke="black"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs className="user_conection_icon_defs">
                      <clipPath
                        id="clip0_624_27626"
                        className="user_conection_icon_clippath"
                      >
                        <rect
                          className="user_conection_icon_rect"
                          width="10"
                          height="10"
                          fill="white"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </h6>
              </div>
              <div className="user_conection_item">
                <h5 className="user_conection_label">Community</h5>
                <div className="detail_top">
                  <a href="#">
                    {" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        width="24"
                        height="24"
                        rx="8.72727"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M16.5706 6.61714L4.97455 11.0603C4.18316 11.3762 4.18774 11.8148 4.82935 12.0105L7.80651 12.9333L14.6948 8.61486C15.0205 8.41794 15.3181 8.52387 15.0735 8.73963L9.49262 13.7443H9.49131L9.49262 13.745L9.28725 16.7942C9.5881 16.7942 9.72087 16.6571 9.88961 16.4952L11.3357 15.098L14.3436 17.3056C14.8982 17.6091 15.2965 17.4532 15.4345 16.7955L17.409 7.54906C17.6111 6.74387 17.0997 6.37929 16.5706 6.61714Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                  <a href="#">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        width="24"
                        height="24"
                        rx="8.72727"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M15.1375 6.54541H16.8102L13.1557 11.1664L17.455 17.4545H14.0887L11.452 13.6408L8.43513 17.4545H6.76132L10.6703 12.5119L6.5459 6.54541H9.99768L12.381 10.0313L15.1375 6.54541ZM14.5503 16.3468H15.4773L9.49403 7.59492H8.49935L14.5503 16.3468Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                  <a href="#">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <rect
                        width="24"
                        height="24"
                        rx="8.72727"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M12.0004 10.2545C12.9644 10.2545 13.7459 11.036 13.7459 12C13.7459 12.9639 12.9644 13.7454 12.0004 13.7454C11.0365 13.7454 10.255 12.9639 10.255 12C10.255 11.036 11.0365 10.2545 12.0004 10.2545Z"
                        fill="#0070C5"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M14.4004 6.54541C15.2103 6.54633 15.9867 6.86846 16.5593 7.4411C17.1319 8.01374 17.4541 8.79012 17.455 9.59996V14.4C17.4541 15.2098 17.1319 15.9862 16.5593 16.5588C15.9867 17.1315 15.2103 17.4536 14.4004 17.4545H9.60044C8.79061 17.4536 8.01422 17.1315 7.44158 16.5588C6.86894 15.9862 6.54682 15.2098 6.5459 14.4V9.59996C6.54682 8.79012 6.86894 8.01374 7.44158 7.4411C8.01422 6.86846 8.79061 6.54633 9.60044 6.54541H14.4004ZM13.0024 9.58105C12.524 9.38288 11.9975 9.33104 11.4897 9.43206C10.9818 9.53308 10.5153 9.78245 10.1491 10.1486C9.78294 10.5148 9.53357 10.9813 9.43255 11.4892C9.33153 11.9971 9.38337 12.5235 9.58153 13.0019C9.7797 13.4803 10.1153 13.8892 10.5459 14.1769C10.9764 14.4646 11.4826 14.6181 12.0004 14.6181C12.6946 14.6174 13.3601 14.3412 13.8509 13.8504C14.3417 13.3596 14.6178 12.6941 14.6186 12C14.6186 11.4821 14.465 10.9759 14.1774 10.5454C13.8897 10.1148 13.4808 9.77921 13.0024 9.58105ZM15.0873 8.55885C14.9677 8.50932 14.8361 8.49637 14.7091 8.52162C14.5822 8.54687 14.4655 8.60921 14.374 8.70075C14.2824 8.79229 14.2201 8.90894 14.1948 9.03591C14.1696 9.16287 14.1825 9.29446 14.2321 9.41405C14.2816 9.53365 14.3655 9.6359 14.4732 9.70782C14.5808 9.77974 14.7074 9.81814 14.8368 9.81814C15.0104 9.81814 15.1769 9.74918 15.2996 9.62643C15.4224 9.50368 15.4914 9.33719 15.4914 9.16359C15.4914 9.03414 15.453 8.90758 15.381 8.79994C15.3091 8.6923 15.2069 8.60839 15.0873 8.55885Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                </div>
              </div>
              <div className="user_conection_item">
                <h5 className="user_conection_label">Explorers</h5>
                <div className="detail_top">
                  <h6 className="user_conection_value">
                    blockchain.info
                    <svg
                      className="user_conection_icon"
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                    >
                      <g
                        className="user_conection_icon_group"
                        clip-path="url(#clip0_624_27626)"
                      >
                        <path
                          className="user_conection_icon_path1"
                          d="M8.75 5.41667V7.91667C8.75 8.13768 8.6622 8.34964 8.50592 8.50592C8.34964 8.6622 8.13768 8.75 7.91667 8.75H2.08333C1.86232 8.75 1.65036 8.6622 1.49408 8.50592C1.3378 8.34964 1.25 8.13768 1.25 7.91667V2.08333C1.25 1.86232 1.3378 1.65036 1.49408 1.49408C1.65036 1.3378 1.86232 1.25 2.08333 1.25H4.58333"
                          stroke="black"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          className="user_conection_icon_path2"
                          d="M8.75 1.25L5 5"
                          stroke="black"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          className="user_conection_icon_path3"
                          d="M6.25 1.25H8.75V3.75"
                          stroke="black"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </g>
                      <defs className="user_conection_icon_defs">
                        <clipPath
                          id="clip0_624_27626"
                          className="user_conection_icon_clippath"
                        >
                          <rect
                            className="user_conection_icon_rect"
                            width="10"
                            height="10"
                            fill="white"
                          />
                        </clipPath>
                      </defs>
                    </svg>
                  </h6>
                  <Dropdown
                    onToggle={(nextShow) => setIsOpenCommunity(nextShow)}
                  >
                    <Dropdown.Toggle variant="success" id="dropdown-community">
                      <svg
                        className={`tranform_rotatesvg ${
                          isOpenCommunity ? "rotate" : ""
                        }`}
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="12"
                        viewBox="0 0 13 12"
                        fill="none"
                      >
                        <path
                          d="M3.5 4.5L6.5 7.5L9.5 4.5"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Dropdown.Toggle>

                    <Dropdown.Menu className="valutedropmenu">
                      <Dropdown.Item href="#/action-1">
                        <div className="inner_valute">
                          <div className="imginner_valute">
                            <img
                              className="valute_icon"
                              src="\assets\coindetail\metamask.svg"
                              alt=""
                            />
                          </div>
                          metamask
                        </div>
                      </Dropdown.Item>
                      {/* other items */}
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="user_conection_item">
                <h5 className="user_conection_label">Community</h5>
                <div className="detail_top">
                  <a href="#">
                    <img src="\assets\coindetail\metamask.svg" alt="" />
                  </a>
                  <a href="#">
                    <img src="\assets\coindetail\trustvalute.svg" alt="" />
                  </a>
                  <a href="#">
                    <img src="\assets\coindetail\cbw.svg" alt="" />
                  </a>
                  <a href="#">
                    <img src="\assets\coindetail\umknowvalute.svg" alt="" />
                  </a>
                  <Dropdown onToggle={(nextShow) => setIsOpenExpl(nextShow)}>
                    <Dropdown.Toggle variant="success" id="dropdown-explorers">
                      <svg
                        className={`tranform_rotatesvg ${
                          isOpenExpl ? "rotate" : ""
                        }`}
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="12"
                        viewBox="0 0 13 12"
                        fill="none"
                      >
                        <path
                          d="M3.5 4.5L6.5 7.5L9.5 4.5"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item href="#/action-1">
                        blockchain.info
                      </Dropdown.Item>
                      <Dropdown.Item href="#/action-2">
                        tradingview.com
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="user_conection_item">
                <h5 className="user_conection_label">Categories</h5>
                <div className="detail_top">
                  <h6 className="user_conection_value ">
                    <span className="connect_vale_elipsis">
                      Smart Contracts Contracts Contracts Plat...
                    </span>
                  </h6>
                  <Dropdown
                    onToggle={(nextShow) => setIsOpenCategories(nextShow)}
                  >
                    <Dropdown.Toggle variant="success" id="dropdown-categories">
                      <svg
                        className={`tranform_rotatesvg ${
                          isOpenCategories ? "rotate" : ""
                        }`}
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="12"
                        viewBox="0 0 13 12"
                        fill="none"
                      >
                        <path
                          d="M3.5 4.5L6.5 7.5L9.5 4.5"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </Dropdown.Toggle>
                    <Dropdown.Menu className="valutedropmenu">
                      <Dropdown.Item href="#/action-1">
                        Blockchain.info
                      </Dropdown.Item>
                      <Dropdown.Item href="#/action-2">
                        Blockchain.info
                      </Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </div>
              </div>
              <div className="user_conection_item">
                <h5 className="user_conection_label">UCID</h5>
                <h6 className="user_conection_value">
                  1
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_624_27688)">
                      <path
                        d="M8.33301 3.33337H4.16634C3.7061 3.33337 3.33301 3.70647 3.33301 4.16671V8.33337C3.33301 8.79361 3.7061 9.16671 4.16634 9.16671H8.33301C8.79324 9.16671 9.16634 8.79361 9.16634 8.33337V4.16671C9.16634 3.70647 8.79324 3.33337 8.33301 3.33337Z"
                        stroke="#464646"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M1.66634 6.66671C1.20801 6.66671 0.833008 6.29171 0.833008 5.83337V1.66671C0.833008 1.20837 1.20801 0.833374 1.66634 0.833374H5.83301C6.29134 0.833374 6.66634 1.20837 6.66634 1.66671"
                        stroke="#464646"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_624_27688">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </h6>
              </div>
            </div>
            <div className="amount_token">
              <h5 className="amount_token_title">Convert</h5>
              <div className="amount_token_box">
                <div className="amount_token_row border_row">
                  <div className="amount_token_content">
                    <div className="amount_token_img_wrap">
                      <img
                        src="\assets\landingassets\bitcoin.svg"
                        alt=""
                        className="amount_token_img"
                      />
                    </div>
                    <div className="amount_token_info">
                      <h4 className="amount_token_name">Bitcoin</h4>
                      <p className="amount_token_symbol">BTC</p>
                    </div>
                  </div>
                  <h5 className="amount_token_value">1</h5>
                </div>
                <div className="amount_token_row">
                  <div className="amount_token_content">
                    <div className="amount_token_img_wrap">
                      <img
                        src="\assets\coindetail\dollar.svg"
                        alt=""
                        className="amount_token_img"
                      />
                    </div>
                    <div className="amount_token_info">
                      <h4 className="amount_token_name">American Dollar</h4>
                      <p className="amount_token_symbol">USD</p>
                    </div>
                  </div>
                  <h5 className="amount_token_value">113,752.65</h5>
                </div>
              </div>
            </div>
          </div>
          <div className="detail_most">
            <div className="desktop_chartview">
              <Coinchart />
            </div>
            <Coinmarkit />
            <Latestnews />
          </div>
        </div>
      </section>
      <Modal className="addtrans" show={show8} onHide={handleClose8} centered>
        <Modal.Header closeButton>
          <Modal.Title>Price Alert</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="buysell">
            <div className="maintabsss">
              <div className="uppertabs">
                <ul className="nav nav-tabs" id="myTab" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="alert-price-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#alert-price"
                      type="button"
                      role="tab"
                      aria-controls="alert-price"
                      aria-selected="true"
                    >
                      Alert by Price
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="alert-percent-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#alert-percent"
                      type="button"
                      role="tab"
                      aria-controls="alert-percent"
                      aria-selected="false"
                    >
                      Alert by %
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tab-content" id="myTabContent">
                <div
                  className="tab-pane fade show active"
                  id="alert-price"
                  role="tabpanel"
                  aria-labelledby="alert-price-tab"
                >
                  <div className="pricecontentmain">
                    <div className="text">
                      <p>When price is under</p>
                      <h2>$113,750.65</h2>
                      <h6>
                        Current Price:<span>$113,752.65</span>
                      </h6>
                    </div>
                  </div>
                  <div className="lastbutton">
                    <button>Set Price Alert</button>
                  </div>
                </div>

                <div
                  className="tab-pane fade"
                  id="alert-percent"
                  role="tabpanel"
                  aria-labelledby="alert-percent-tab"
                >
                  <div className="pricecontentmain">
                    <div className="text">
                      <p>When price increases</p>
                      <div className="price">
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <path
                              d="M9.33301 4.0835H12.833V7.5835"
                              stroke="#0070C5"
                              strokeWidth="1.25"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M12.8337 4.0835L7.87533 9.04183L4.95866 6.12516L1.16699 9.91683"
                              stroke="#0070C5"
                              strokeWidth="1.25"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <h2 className="head">10%</h2>
                      </div>
                      <div className="hourbox">
                        <button>24H</button>
                        <button>1H</button>
                      </div>
                      <h6>
                        Current Price:<span>$113,752.65</span>
                      </h6>
                    </div>
                  </div>
                  <div className="lastbutton">
                    <button>Set Price Alert</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Sidecoindetail;
