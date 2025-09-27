import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
import Modal from "react-bootstrap/Modal";
const Cryptocurrency = () => {
  const [show6, setShow6] = useState(false);
  const handleClose6 = () => setShow6(false);
  const handleShow6 = () => setShow6(true);
  return (
    <>
      <section className="cryptocurrency">
        <div className="parentmain">
          <h2 className="mainhead">Cryptocurrency Converter & Calculator</h2>
          <p>
            Easily convert crypto to fiat or between digital assets with
            real-time exchange rates and accurate calculations.
          </p>
        </div>
        <div className="bottomcardmain">
          <div className="parentinputs">
            <div className="left">
              <input type="text" placeholder="1" />
              <div className="dropmainnnnn">
                <Dropdown>
                  <Dropdown.Toggle id="dropdown-basic">
                    <div className="dropparent">
                      <div className="token_img_prnt">
                        <img
                          className="converttoken"
                          src="\assets\crypto\btc.svg"
                          alt=""
                        />
                      </div>
                      BTC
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
                    <Dropdown.Item href="#/action-1">
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
            <div onClick={handleShow6} className="center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M2.66797 4.66669H13.3346"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <path
                  d="M13.3346 11.3333H2.66797"
                  stroke="#141519"
                  stroke-width="1.25"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
            <div className="left">
              <input type="text" placeholder="1" />
              <div className="dropmainnnnn">
                <Dropdown>
                  <Dropdown.Toggle id="dropdown-basic">
                    <div className="dropparent">
                      <div className="token_img_prnt">
                        <img
                          className="converttoken"
                          src="\assets\crypto\eth.svg"
                          alt=""
                        />
                      </div>
                      ETH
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
                    <Dropdown.Item href="#/action-1">
                      {" "}
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-2">
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                    <Dropdown.Item href="#/action-3">
                      <div className="token_img_item">
                        <img
                          className="token_img"
                          src="\assets\crypto\trx.svg"
                          alt=""
                        />
                      </div>
                      Tron
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>
            </div>
          </div>
          <p className="cardpara">
            BTC to USD: 1 Bitcoin converts to $112,882.41 USD as of August 28 at
            11:26 AM
          </p>
          <div className="popularbox">
            <h4>Popular Conversion</h4>
            <div className="button_cunverter">
              <div className="convert_chld">
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\trx.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">BTC</h4>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.66797 4.66669H13.3346"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13.3346 11.3333H2.66797"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\gbp.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">GBP</h4>
                </div>
              </div>
              <div className="convert_chld">
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\xrp.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">XRP</h4>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.66797 4.66669H13.3346"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13.3346 11.3333H2.66797"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\eth.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">ETH</h4>
                </div>
              </div>
              <div className="convert_chld">
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\eth.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">ETH</h4>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.66797 4.66669H13.3346"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13.3346 11.3333H2.66797"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\solana.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">SOL</h4>
                </div>
              </div>
              <div className="convert_chld">
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\trx.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">BTC</h4>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.66797 4.66669H13.3346"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13.3346 11.3333H2.66797"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\trx.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">BTC</h4>
                </div>
              </div>
              <div className="convert_chld">
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\trx.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">BTC</h4>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M5.33463 2L2.66797 4.66667L5.33463 7.33333"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.66797 4.66669H13.3346"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M10.668 14L13.3346 11.3334L10.668 8.66669"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M13.3346 11.3333H2.66797"
                    stroke="#919191"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <div className="left_token">
                  <div className="token_img">
                    <img
                      className="img_token"
                      src="\assets\crypto\xlm.svg"
                      alt=""
                    />
                  </div>
                  <h4 className="token_name">XLM</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Modal className="addtrans" show={show6} onHide={handleClose6} centered>
        <Modal.Header closeButton>
          <Modal.Title>Select Currency</Modal.Title>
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
                handleShow7();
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

export default Cryptocurrency;
