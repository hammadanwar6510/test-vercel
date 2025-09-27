import React, { useState } from "react";
import { Modal } from "react-bootstrap";
import Dropdown from "react-bootstrap/Dropdown";
const Comparedata = () => {
  const [show6, setShow6] = useState(false);
  const handleClose6 = () => setShow6(false);
  const handleShow6 = () => setShow6(true);
  // State to track the number of dropdowns
  const [dropdownCount, setDropdownCount] = useState(1);

  // Function to add a new dropdown
  const addDropdown = () => {
    setDropdownCount(dropdownCount + 1);
  };
  return (
    <>
      <section className="main_compare_Data">
        <div className="full-container">
          <div className="innner_compare">
            <div className="dropdown_divvv_Side">
              {/* Map over the dropdownCount to render the required number of dropdowns */}
              {[...Array(dropdownCount)].map((_, index) => (
                <Dropdown key={index} onClick={handleShow6}>
                  <Dropdown.Toggle variant="success" id="dropdown-basic">
                    <div className="select_coin">
                      <div className="uploooadside">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                        >
                          <path
                            d="M9.5 1.5H2.5C1.94772 1.5 1.5 1.94772 1.5 2.5V9.5C1.5 10.0523 1.94772 10.5 2.5 10.5H9.5C10.0523 10.5 10.5 10.0523 10.5 9.5V2.5C10.5 1.94772 10.0523 1.5 9.5 1.5Z"
                            stroke="#141519"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M4.5 5.5C5.05228 5.5 5.5 5.05228 5.5 4.5C5.5 3.94772 5.05228 3.5 4.5 3.5C3.94772 3.5 3.5 3.94772 3.5 4.5C3.5 5.05228 3.94772 5.5 4.5 5.5Z"
                            stroke="#141519"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M10.5 7.49997L8.957 5.95697C8.76947 5.7695 8.51516 5.66418 8.25 5.66418C7.98484 5.66418 7.73053 5.7695 7.543 5.95697L3 10.5"
                            stroke="#141519"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                      </div>
                      <h3>Select Coin</h3>
                    </div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      Another action
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      Something else
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              ))}

              {/* Plus Icon to Add More Dropdowns */}
              <div className="plus_div" onClick={addDropdown}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                >
                  <path
                    d="M3.75 9H14.25"
                    stroke="black"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M9 3.75V14.25"
                    stroke="black"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="scrool_Sode">
              <div className="tballle newwwtablee">
                <div className="top_Side">
                  <h4>Comparing</h4>
                  <h4>Bitcoin</h4>
                  <h4>Ethereum</h4>
                  <h4></h4>
                  <h4></h4>
                  <h4></h4>
                </div>

                <div className="oneline">
                  <p>Price</p>
                  <p className="oneline_text">$113,814</p>
                  <p className="oneline_text">$4,197.24</p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                </div>
                <div className="twoline">
                  <h5>Price Change (24H)</h5>
                  <h5 className="pricedecrease">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M10.0156 4.76531L6.26561 8.51531C6.23078 8.55018 6.18942 8.57784 6.1439 8.59671C6.09837 8.61558 6.04958 8.62529 6.0003 8.62529C5.95101 8.62529 5.90222 8.61558 5.85669 8.59671C5.81117 8.57784 5.76981 8.55018 5.73498 8.51531L1.98498 4.76531C1.93248 4.71287 1.89672 4.64602 1.88222 4.57324C1.86773 4.50046 1.87515 4.42501 1.90356 4.35645C1.93197 4.28789 1.98008 4.22931 2.0418 4.1881C2.10352 4.1469 2.17608 4.12494 2.2503 4.125H9.75029C9.82451 4.12494 9.89707 4.1469 9.95879 4.1881C10.0205 4.22931 10.0686 4.28789 10.097 4.35645C10.1254 4.42501 10.1329 4.50046 10.1184 4.57324C10.1039 4.64602 10.0681 4.71287 10.0156 4.76531Z"
                        fill="#EA3943"
                      />
                    </svg>
                    0.44%
                  </h5>
                  <h5 className="pricedecrease">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M10.0156 4.76531L6.26561 8.51531C6.23078 8.55018 6.18942 8.57784 6.1439 8.59671C6.09837 8.61558 6.04958 8.62529 6.0003 8.62529C5.95101 8.62529 5.90222 8.61558 5.85669 8.59671C5.81117 8.57784 5.76981 8.55018 5.73498 8.51531L1.98498 4.76531C1.93248 4.71287 1.89672 4.64602 1.88222 4.57324C1.86773 4.50046 1.87515 4.42501 1.90356 4.35645C1.93197 4.28789 1.98008 4.22931 2.0418 4.1881C2.10352 4.1469 2.17608 4.12494 2.2503 4.125H9.75029C9.82451 4.12494 9.89707 4.1469 9.95879 4.1881C10.0205 4.22931 10.0686 4.28789 10.097 4.35645C10.1254 4.42501 10.1329 4.50046 10.1184 4.57324C10.1039 4.64602 10.0681 4.71287 10.0156 4.76531Z"
                        fill="#EA3943"
                      />
                    </svg>
                    0.44%
                  </h5>
                  <h5></h5>
                  <h5></h5>
                  <h5></h5>
                </div>
                <div className="oneline">
                  <p>Market Cap</p>
                  <p className="oneline_text">$2,265,914,918,060</p>
                  <p className="oneline_text">$507,500,523,490</p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                </div>
                <div className="twoline">
                  <h5>Market Cap Change</h5>
                  <h5 className="priceincrease">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M10.0156 7.23469L6.26561 3.48469C6.23078 3.44982 6.18942 3.42216 6.1439 3.40329C6.09837 3.38442 6.04958 3.37471 6.0003 3.37471C5.95101 3.37471 5.90222 3.38442 5.85669 3.40329C5.81117 3.42216 5.76981 3.44982 5.73498 3.48469L1.98498 7.23469C1.93248 7.28713 1.89672 7.35398 1.88222 7.42676C1.86773 7.49954 1.87515 7.57499 1.90356 7.64355C1.93197 7.71211 1.98008 7.77069 2.0418 7.8119C2.10352 7.8531 2.17608 7.87506 2.2503 7.875H9.75029C9.82451 7.87506 9.89707 7.8531 9.95879 7.8119C10.0205 7.77069 10.0686 7.71211 10.097 7.64355C10.1254 7.57499 10.1329 7.49954 10.1184 7.42676C10.1039 7.35398 10.0681 7.28713 10.0156 7.23469Z"
                        fill="#16C784"
                      />
                    </svg>
                    0.60%
                  </h5>
                  <h5 className="priceincrease">
                    {" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M10.0156 7.23469L6.26561 3.48469C6.23078 3.44982 6.18942 3.42216 6.1439 3.40329C6.09837 3.38442 6.04958 3.37471 6.0003 3.37471C5.95101 3.37471 5.90222 3.38442 5.85669 3.40329C5.81117 3.42216 5.76981 3.44982 5.73498 3.48469L1.98498 7.23469C1.93248 7.28713 1.89672 7.35398 1.88222 7.42676C1.86773 7.49954 1.87515 7.57499 1.90356 7.64355C1.93197 7.71211 1.98008 7.77069 2.0418 7.8119C2.10352 7.8531 2.17608 7.87506 2.2503 7.875H9.75029C9.82451 7.87506 9.89707 7.8531 9.95879 7.8119C10.0205 7.77069 10.0686 7.71211 10.097 7.64355C10.1254 7.57499 10.1329 7.49954 10.1184 7.42676C10.1039 7.35398 10.0681 7.28713 10.0156 7.23469Z"
                        fill="#16C784"
                      />
                    </svg>
                    0.60%
                  </h5>
                  <h5 className="priceincrease"></h5>
                  <h5 className="priceincrease"></h5>
                  <h5 className="priceincrease"></h5>
                </div>
                <div className="oneline">
                  <p>24H Volume</p>
                  <p className="oneline_text">$45,430,203,378</p>
                  <p className="oneline_text">$41,762,456,611</p>
                  <p className="oneline_text"></p>
                  <p></p>
                  <p></p>
                </div>
                <div className="twoline">
                  <h5>Circulating Supply</h5>
                  <h5 className="twoline_text">19,908,934</h5>
                  <h5 className="twoline_text">120,707,692</h5>
                  <h5 className="twoline_text"></h5>
                  <h5 className="twoline_text"></h5>
                  <h5 className="twoline_text"></h5>
                </div>
                <div className="oneline">
                  <p>Active Since</p>
                  <p className="oneline_text">July 13, 2010</p>
                  <p className="oneline_text">Aug 7, 2015</p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                  <p className="oneline_text"></p>
                </div>
                <div className="twoline">
                  <h5>Rank</h5>
                  <h5 className="twoline_text">#1</h5>
                  <h5 className="twoline_text">#2</h5>
                  <h5 className="twoline_text"></h5>
                  <h5 className="twoline_text"></h5>
                  <h5 className="twoline_text"></h5>
                </div>
              </div>
            </div>

            <div className="tballle">
              <h6>Chart</h6>
              <div>
                <div className="rytttttt">
                  <nav>
                    <div class="nav nav-tabs" id="nav-tab" role="tablist">
                      <button
                        class="nav-link active"
                        id="nav-home-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-home"
                        type="button"
                        role="tab"
                        aria-controls="nav-home"
                        aria-selected="true"
                      >
                        Price
                      </button>
                      <button
                        class="nav-link"
                        id="nav-profile-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-profile"
                        type="button"
                        role="tab"
                        aria-controls="nav-profile"
                        aria-selected="false"
                      >
                        Market Cap
                      </button>
                      <button
                        class="nav-link"
                        id="nav-contact-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#nav-contact"
                        type="button"
                        role="tab"
                        aria-controls="nav-contact"
                        aria-selected="false"
                      >
                        Volume
                      </button>
                    </div>
                  </nav>
                  <div className="main_hours">
                    <div className="hours_div">
                      <span>1H</span>
                      <span>1D</span>
                      <span>7D</span>
                      <span>1M</span>
                      <span>90D</span>
                      <span>1Y</span>
                      <span>3Y</span>
                    </div>
                    <div className="svggicons">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                      >
                        <path
                          d="M7 8.75V1.75"
                          stroke="#616161"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M12.25 8.75V11.0833C12.25 11.3928 12.1271 11.6895 11.9083 11.9083C11.6895 12.1271 11.3928 12.25 11.0833 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V8.75"
                          stroke="#616161"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M4.08301 5.83337L6.99967 8.75004L9.91634 5.83337"
                          stroke="#616161"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                <div class="tab-content" id="nav-tabContent">
                  <div
                    class="tab-pane fade show active"
                    id="nav-home"
                    role="tabpanel"
                    aria-labelledby="nav-home-tab"
                  >
                    <div className="chart_prnt">
                      <img src="\assets\chartimg.svg" alt="" />
                    </div>
                  </div>
                  <div
                    class="tab-pane fade"
                    id="nav-profile"
                    role="tabpanel"
                    aria-labelledby="nav-profile-tab"
                  >
                    chart
                  </div>
                  <div
                    class="tab-pane fade"
                    id="nav-contact"
                    role="tabpanel"
                    aria-labelledby="nav-contact-tab"
                  >
                    chart
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal className="addtrans" show={show6} onHide={handleClose6} centered>
        <Modal.Header closeButton>
          <Modal.Title>Select Coin</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="searchbox">
            <input type="text" placeholder="Search Coins" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M9.57527 9.57576L11.6663 11.6668L9.57527 9.57576ZM10.8179 6.5759C10.8179 8.91892 8.91849 10.8183 6.57548 10.8183C4.23241 10.8183 2.33301 8.91892 2.33301 6.5759C2.33301 4.23289 4.23241 2.3335 6.57548 2.3335C8.91849 2.3335 10.8179 4.23289 10.8179 6.5759Z"
                stroke="#141519"
                stroke-width="1.33333"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div className="parentcoins">
            <div
              className="innercoin "
              onClick={() => {
                handleClose6();
              }}
            >
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\btc.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Bitcoin <span>BTC</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\eth.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Ethereum <span>ETH</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\xrp.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  XRP <span>XRP</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\trx.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Tether <span>USDT</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\bnb.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  BNB <span>BNB</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\solana.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Solana <span>SOL</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\btc.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Bitcoin <span>BTC</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\eth.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Ethereum <span>ETH</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\xrp.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  XRP <span>XRP</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\eth.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Tether <span>USDT</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\bnb.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  BNB <span>BNB</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\solana.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Solana <span>SOL</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\btc.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Bitcoin <span>BTC</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\eth.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Ethereum <span>ETH</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\xrp.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  XRP <span>XRP</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\eth.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Tether <span>USDT</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\bnb.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  BNB <span>BNB</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\crypto\solana.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">
                  Solana <span>SOL</span>
                </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          {/* <div className="lastbutton">
            <button>Create Connection</button>
          </div> */}
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Comparedata;
