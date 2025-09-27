import AssetsChart from "@/components/walletanalysis/walletassets/AssetsChart";
import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import ProgressBar from "react-bootstrap/ProgressBar";
const Othersportfolio = () => {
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
                <Dropdown>
                  <Dropdown.Toggle variant="success" id="dropdown-basic">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M5.25 1.75H2.33333C2.01117 1.75 1.75 2.01117 1.75 2.33333V5.25C1.75 5.57217 2.01117 5.83333 2.33333 5.83333H5.25C5.57217 5.83333 5.83333 5.57217 5.83333 5.25V2.33333C5.83333 2.01117 5.57217 1.75 5.25 1.75Z"
                        stroke="#0070C5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M11.667 1.75H8.75033C8.42816 1.75 8.16699 2.01117 8.16699 2.33333V5.25C8.16699 5.57217 8.42816 5.83333 8.75033 5.83333H11.667C11.9892 5.83333 12.2503 5.57217 12.2503 5.25V2.33333C12.2503 2.01117 11.9892 1.75 11.667 1.75Z"
                        stroke="#0070C5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M11.667 8.16699H8.75033C8.42816 8.16699 8.16699 8.42816 8.16699 8.75033V11.667C8.16699 11.9892 8.42816 12.2503 8.75033 12.2503H11.667C11.9892 12.2503 12.2503 11.9892 12.2503 11.667V8.75033C12.2503 8.42816 11.9892 8.16699 11.667 8.16699Z"
                        stroke="#0070C5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M5.25 8.16699H2.33333C2.01117 8.16699 1.75 8.42816 1.75 8.75033V11.667C1.75 11.9892 2.01117 12.2503 2.33333 12.2503H5.25C5.57217 12.2503 5.83333 11.9892 5.83333 11.667V8.75033C5.83333 8.42816 5.57217 8.16699 5.25 8.16699Z"
                        stroke="#0070C5"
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
            </div>
          </div>

          <div className="ai_summery">
            <div className="left_ai_summery">
              <div>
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
              </div>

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
            <button className="button_learn_more_ai_summery">Learn More</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Othersportfolio;
