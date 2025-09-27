import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import AssetsChart from "./AssetsChart";
import ProgressBar from "react-bootstrap/ProgressBar";
import Modal from "react-bootstrap/Modal";

const Walletassets = () => {
  const [show10, setShow10] = useState(false);
  const handleClose10 = () => setShow10(false);
  const handleShow10 = () => setShow10(true);
  return (
    <>
      <section className="assetswallet">
        <div className="medium-container">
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
                <span className="valute_tag">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                  >
                    <path
                      d="M11.4375 4.8263H3.23438V4.49269L10.4531 3.90553V4.49269H11.4375V3.49185C11.4375 2.7579 10.8528 2.2428 10.1388 2.34622L3.54938 3.30302C2.83472 3.40711 2.25 4.09235 2.25 4.8263V11.4986C2.25 11.8525 2.38828 12.1919 2.63442 12.4422C2.88056 12.6924 3.2144 12.833 3.5625 12.833H11.4375C11.7856 12.833 12.1194 12.6924 12.3656 12.4422C12.6117 12.1919 12.75 11.8525 12.75 11.4986V6.16075C12.75 5.80683 12.6117 5.46741 12.3656 5.21715C12.1194 4.96689 11.7856 4.8263 11.4375 4.8263ZM10.4531 9.50088C10.3238 9.50084 10.1958 9.4749 10.0763 9.42455C9.95687 9.37419 9.84834 9.30041 9.75693 9.20741C9.66552 9.11441 9.59303 9.00402 9.54358 8.88253C9.49413 8.76105 9.46871 8.63085 9.46875 8.49938C9.46879 8.3679 9.49431 8.23772 9.54383 8.11627C9.59336 7.99482 9.66593 7.88448 9.75739 7.79154C9.84886 7.6986 9.95744 7.62489 10.0769 7.57462C10.1964 7.52435 10.3245 7.49849 10.4538 7.49854C10.7149 7.49863 10.9654 7.60419 11.15 7.79201C11.3346 7.97983 11.4382 8.23452 11.4382 8.50004C11.4381 8.76557 11.3342 9.02019 11.1495 9.20788C10.9648 9.39558 10.7143 9.50097 10.4531 9.50088Z"
                      fill="#07A468"
                    />
                  </svg>
                  Active
                </span>
                <span className="whale_tag">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                  >
                    <path
                      d="M11.4375 4.8263H3.23438V4.49269L10.4531 3.90553V4.49269H11.4375V3.49185C11.4375 2.7579 10.8528 2.2428 10.1388 2.34622L3.54938 3.30302C2.83472 3.40711 2.25 4.09235 2.25 4.8263V11.4986C2.25 11.8525 2.38828 12.1919 2.63442 12.4422C2.88056 12.6924 3.2144 12.833 3.5625 12.833H11.4375C11.7856 12.833 12.1194 12.6924 12.3656 12.4422C12.6117 12.1919 12.75 11.8525 12.75 11.4986V6.16075C12.75 5.80683 12.6117 5.46741 12.3656 5.21715C12.1194 4.96689 11.7856 4.8263 11.4375 4.8263ZM10.4531 9.50088C10.3238 9.50084 10.1958 9.4749 10.0763 9.42455C9.95687 9.37419 9.84834 9.30041 9.75693 9.20741C9.66552 9.11441 9.59303 9.00402 9.54358 8.88253C9.49413 8.76105 9.46871 8.63085 9.46875 8.49938C9.46879 8.3679 9.49431 8.23772 9.54383 8.11627C9.59336 7.99482 9.66593 7.88448 9.75739 7.79154C9.84886 7.6986 9.95744 7.62489 10.0769 7.57462C10.1964 7.52435 10.3245 7.49849 10.4538 7.49854C10.7149 7.49863 10.9654 7.60419 11.15 7.79201C11.3346 7.97983 11.4382 8.23452 11.4382 8.50004C11.4381 8.76557 11.3342 9.02019 11.1495 9.20788C10.9648 9.39558 10.7143 9.50097 10.4531 9.50088Z"
                      fill="#07A468"
                    />
                  </svg>
                  Active
                </span>
              </div>
              <div className="assets_header_right">
                <div onClick={handleShow10} className="bell_icon">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                  >
                    <path
                      d="M6.48975 12.25C6.59215 12.4273 6.73942 12.5746 6.91677 12.677C7.09412 12.7794 7.2953 12.8333 7.50008 12.8333C7.70486 12.8333 7.90604 12.7794 8.08339 12.677C8.26074 12.5746 8.40801 12.4273 8.51041 12.25"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M2.4029 8.94049C2.32669 9.02401 2.2764 9.12788 2.25814 9.23946C2.23989 9.35104 2.25445 9.46552 2.30006 9.56897C2.34567 9.67243 2.42036 9.7604 2.51504 9.82219C2.60973 9.88397 2.72033 9.91691 2.8334 9.91699H12.1667C12.2798 9.91703 12.3904 9.88422 12.4852 9.82255C12.5799 9.76088 12.6547 9.67301 12.7004 9.56963C12.7461 9.46624 12.7608 9.35179 12.7427 9.2402C12.7246 9.12861 12.6745 9.02469 12.5984 8.94108C11.8226 8.14133 11.0001 7.29141 11.0001 4.66699C11.0001 3.73873 10.6313 2.8485 9.97494 2.19212C9.31856 1.53574 8.42832 1.16699 7.50006 1.16699C6.5718 1.16699 5.68157 1.53574 5.02519 2.19212C4.36881 2.8485 4.00006 3.73873 4.00006 4.66699C4.00006 7.29141 3.17698 8.14133 2.4029 8.94049Z"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <Dropdown>
                  <Dropdown.Toggle variant="success" id="dropdown-basic">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="14"
                      viewBox="0 0 15 14"
                      fill="none"
                    >
                      <path
                        d="M5.75 1.75H2.83333C2.51117 1.75 2.25 2.01117 2.25 2.33333V5.25C2.25 5.57217 2.51117 5.83333 2.83333 5.83333H5.75C6.07217 5.83333 6.33333 5.57217 6.33333 5.25V2.33333C6.33333 2.01117 6.07217 1.75 5.75 1.75Z"
                        stroke="#616161"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12.1665 1.75H9.24984C8.92767 1.75 8.6665 2.01117 8.6665 2.33333V5.25C8.6665 5.57217 8.92767 5.83333 9.24984 5.83333H12.1665C12.4887 5.83333 12.7498 5.57217 12.7498 5.25V2.33333C12.7498 2.01117 12.4887 1.75 12.1665 1.75Z"
                        stroke="#616161"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M12.1665 8.16699H9.24984C8.92767 8.16699 8.6665 8.42816 8.6665 8.75033V11.667C8.6665 11.9892 8.92767 12.2503 9.24984 12.2503H12.1665C12.4887 12.2503 12.7498 11.9892 12.7498 11.667V8.75033C12.7498 8.42816 12.4887 8.16699 12.1665 8.16699Z"
                        stroke="#616161"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M5.75 8.16699H2.83333C2.51117 8.16699 2.25 8.42816 2.25 8.75033V11.667C2.25 11.9892 2.51117 12.2503 2.83333 12.2503H5.75C6.07217 12.2503 6.33333 11.9892 6.33333 11.667V8.75033C6.33333 8.42816 6.07217 8.16699 5.75 8.16699Z"
                        stroke="#616161"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    All Networks
                    <svg
                      className="tranform_rotatesvg"
                      xmlns="http://www.w3.org/2000/svg"
                      width="13"
                      height="12"
                      viewBox="0 0 13 12"
                      fill="none"
                    >
                      <path
                        d="M3.5 4.5L6.5 7.5L9.5 4.5"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">TRC20</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">UID</Dropdown.Item>
                    <Dropdown.Item href="#/action-3">TRON(TRC)</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
                <div className="buttonwhishlist">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="14"
                    viewBox="0 0 15 14"
                    fill="none"
                  >
                    <path
                      d="M7.22283 1.33901C7.24839 1.28737 7.28788 1.24389 7.33684 1.21349C7.3858 1.1831 7.44228 1.16699 7.49991 1.16699C7.55754 1.16699 7.61402 1.1831 7.66298 1.21349C7.71194 1.24389 7.75143 1.28737 7.77699 1.33901L9.12449 4.06843C9.21326 4.24808 9.3443 4.4035 9.50636 4.52136C9.66842 4.63922 9.85665 4.716 10.0549 4.7451L13.0684 5.1861C13.1255 5.19437 13.1792 5.21846 13.2233 5.25563C13.2674 5.2928 13.3002 5.34158 13.3181 5.39645C13.3359 5.45132 13.3381 5.51008 13.3243 5.5661C13.3104 5.62212 13.2812 5.67315 13.2399 5.71343L11.0606 7.8356C10.9169 7.97566 10.8093 8.14855 10.7472 8.33938C10.6851 8.53022 10.6704 8.73328 10.7042 8.9311L11.2187 11.9294C11.2287 11.9865 11.2226 12.0453 11.2009 12.099C11.1792 12.1527 11.1428 12.1993 11.0959 12.2333C11.049 12.2674 10.9935 12.2876 10.9357 12.2916C10.8779 12.2956 10.8201 12.2833 10.7689 12.2561L8.07508 10.8398C7.89758 10.7466 7.7001 10.6979 7.49962 10.6979C7.29914 10.6979 7.10166 10.7466 6.92416 10.8398L4.23091 12.2561C4.17977 12.2832 4.12206 12.2953 4.06434 12.2912C4.00662 12.2871 3.95121 12.2669 3.90442 12.2329C3.85762 12.1989 3.82131 12.1524 3.79963 12.0987C3.77794 12.0451 3.77174 11.9864 3.78174 11.9294L4.29566 8.93168C4.32961 8.73377 4.3149 8.53058 4.25281 8.33962C4.19071 8.14867 4.0831 7.97569 3.93924 7.8356L1.75991 5.71401C1.71826 5.67378 1.68874 5.62266 1.67472 5.56647C1.6607 5.51029 1.66275 5.45129 1.68062 5.39621C1.6985 5.34113 1.73148 5.29217 1.77582 5.25492C1.82016 5.21767 1.87407 5.19362 1.93141 5.18551L4.94433 4.7451C5.14281 4.71622 5.3313 4.63955 5.49358 4.52167C5.65587 4.4038 5.78707 4.24825 5.87591 4.06843L7.22283 1.33901Z"
                      stroke="#616161"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <p className="text_whishlist">Add to Watchlist</p>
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
            </div>
          </div>
        </div>
      </section>
      <Modal className="addtrans" show={show10} onHide={handleClose10} centered>
        <Modal.Header closeButton>
          <Modal.Title>Buy/Sell Alert</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="parentalert">
            <div className="inneralertmain">
              <div className="left">
                <div className="innerleft">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M7 9.91667V1.75"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M3.5 6.41602L7 9.91602L10.5 6.41602"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M11.0832 12.25H2.9165"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="innerright">
                  <h6>Buy Alert</h6>
                  <p>Get notified whenever a new buy is made.</p>
                </div>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle" type="checkbox" />
                  <label class="toggle-label" for="toggle"></label>
                </div>
              </div>
            </div>
            <div className="inneralertmain">
              <div className="left">
                <div className="innerleft">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M7 9.91667V1.75"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M3.5 6.41602L7 9.91602L10.5 6.41602"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M11.0832 12.25H2.9165"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="innerright">
                  <h6>Sell Alert</h6>
                  <p>Get notified whenever a new sell is made.</p>
                </div>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle1" type="checkbox" />
                  <label class="toggle-label" for="toggle1"></label>
                </div>
              </div>
            </div>
            <div className="inneralertmain">
              <div className="left">
                <div className="innerleft">
                  <span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M7 9.91667V1.75"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M3.5 6.41602L7 9.91602L10.5 6.41602"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M11.0832 12.25H2.9165"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="innerright">
                  <h6>Whale Transaction</h6>
                  <p>Instant alerts on large tracked wallet transactions</p>
                </div>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle2" type="checkbox" />
                  <label class="toggle-label" for="toggle2"></label>
                </div>
              </div>
            </div>
          </div>
          <div className="lastbutton">
            <button>Confirm</button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Walletassets;
