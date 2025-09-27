import React, { useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Accordion from "react-bootstrap/Accordion";
import { Dropdown, Pagination } from "react-bootstrap";
const Whaletransaction = () => {
  const [key, setKey] = useState("Coins");
  return (
    <>
      <section className="assets_table">
        <div className="whale_transaction_container">
          <div className="whaler_header">
            <h1 className="header_text">
              Monitor Whale Activity Across the Market
            </h1>
            <p className="text_inner">
              Stay informed on every major move by large holders with instant
              alerts and detailed transaction insights.
            </p>
          </div>
          <div className="dastopmain desktop_view_assets">
            <div className="parenthead">
              <div className="leftside">
                <h2 className="heading">Whale Transactions</h2>
              </div>
            </div>

            <div class="tab-content" id="myTabContent">
              <div
                class="tab-pane fade show active"
                id="home"
                role="tabpanel"
                aria-labelledby="home-tab"
              >
                <div className="main-card">
                  <div className="table-responsive">
                    <table className="table">
                      <thead className="tblheadss">
                        <tr>
                          <th>Transaction Type </th>
                          <th>Date </th>
                          <th>Asset</th>
                          <th>From</th>
                          <th>To</th>
                          <th>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\arrow_upword.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Transfer</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">$382,520</p>
                              <p className="timeupdate">07:02 PM</p>
                            </div>
                          </td>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\landingassets\bitcoin.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">
                                Bitcoin<span>BTC</span>
                              </p>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="cryptolink">
                              0xa3t...5f6
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="13"
                                height="13"
                                viewBox="0 0 13 13"
                                fill="none"
                              >
                                <path
                                  d="M11 6.7002V9.7002C11 9.96541 10.8946 10.2198 10.7071 10.4073C10.5196 10.5948 10.2652 10.7002 10 10.7002H3C2.73478 10.7002 2.48043 10.5948 2.29289 10.4073C2.10536 10.2198 2 9.96541 2 9.7002V2.7002C2 2.43498 2.10536 2.18062 2.29289 1.99309C2.48043 1.80555 2.73478 1.7002 3 1.7002H6"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M11 1.7002L6.5 6.2002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M8 1.7002H11V4.7002"
                                  stroke="#464646"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">542.52 ETH</p>
                              <p className="timeupdate">$2,387,066.99</p>
                            </div>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                    <div className="pagination_table">
                      <div className="paginationmainss">
                        <div className="pagination__left">
                          <p className="paginationtitle">
                            SHOWING 1-100 OF 9509
                          </p>
                          <Dropdown>
                            <Dropdown.Toggle
                              variant="success"
                              id="dropdown-basic"
                            >
                              100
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
                                200
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-2">
                                300
                              </Dropdown.Item>
                              <Dropdown.Item href="#/action-3">
                                400
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                        <Pagination>
                          <Pagination.First className="prevbtn" />
                          <a href="#">
                            {" "}
                            <img
                              src="\assets\exploreimgs\prv_btn.svg"
                              alt=""
                            />{" "}
                          </a>
                          <Pagination.Item active>{1}</Pagination.Item>

                          <Pagination.Item>{2}</Pagination.Item>
                          <Pagination.Item>{3}</Pagination.Item>
                          <Pagination.Item>{4}</Pagination.Item>
                          <Pagination.Item>{5}</Pagination.Item>

                          <Pagination.Ellipsis />
                          <Pagination.Item>{96}</Pagination.Item>

                          <a className="prev_next" href="#">
                            {" "}
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <path
                                d="M4.5 9L7.5 6L4.5 3"
                                stroke="#999999"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </a>
                          <Pagination.Last className="prevbtn" />
                        </Pagination>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mobileview_assets d-none">
            <div className="mainbox">
              <div className="uppercontent">
                <h2>Whale Transactions</h2>
              </div>
              <div className="maintabsss">
                <div id="controlled-tab-example" className="bannertabs">
                  <div className="acc_prnt_main" eventKey="Coins" title="Coins">
                    <div className="maincontent">
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="1">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="second">
                                    <h5 className="hash_text">
                                      Transaction Type
                                    </h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\valuteanalysis\arrow_upword.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">Transfer</p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Date</h5>
                                    <p className="text">
                                      Aug 18, 2025 <span>07:02 PM</span>
                                    </p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parent_assets">
                                    <div className="second">
                                      <h5 className="hash_text">Name</h5>
                                      <div className="parenttextacc">
                                        <div className="token_img_prnt">
                                          <img
                                            src="\assets\landingassets\Etherium.svg"
                                            alt=""
                                            className="token_img"
                                          />
                                        </div>
                                        <p className="text">
                                          Bitcoin<span>BTC</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">From</h5>
                                      <p className="text">
                                        0xa3q...5r2{" "}
                                        <span>
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="12"
                                            height="13"
                                            viewBox="0 0 12 13"
                                            fill="none"
                                          >
                                            <g clip-path="url(#clip0_624_54396)">
                                              <path
                                                d="M10 4.59961H5C4.44772 4.59961 4 5.04732 4 5.59961V10.5996C4 11.1519 4.44772 11.5996 5 11.5996H10C10.5523 11.5996 11 11.1519 11 10.5996V5.59961C11 5.04732 10.5523 4.59961 10 4.59961Z"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                              <path
                                                d="M2 8.59961C1.45 8.59961 1 8.14961 1 7.59961V2.59961C1 2.04961 1.45 1.59961 2 1.59961H7C7.55 1.59961 8 2.04961 8 2.59961"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_624_54396">
                                                <rect
                                                  width="12"
                                                  height="12"
                                                  fill="white"
                                                  transform="translate(0 0.599609)"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="parent_assets assets_margin">
                                    <div className="third">
                                      <h5 className="hash_text">To</h5>
                                      <p className="text">
                                        0xa3q...5r2{" "}
                                        <span>
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="12"
                                            height="13"
                                            viewBox="0 0 12 13"
                                            fill="none"
                                          >
                                            <g clip-path="url(#clip0_624_54396)">
                                              <path
                                                d="M10 4.59961H5C4.44772 4.59961 4 5.04732 4 5.59961V10.5996C4 11.1519 4.44772 11.5996 5 11.5996H10C10.5523 11.5996 11 11.1519 11 10.5996V5.59961C11 5.04732 10.5523 4.59961 10 4.59961Z"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                              <path
                                                d="M2 8.59961C1.45 8.59961 1 8.14961 1 7.59961V2.59961C1 2.04961 1.45 1.59961 2 1.59961H7C7.55 1.59961 8 2.04961 8 2.59961"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_624_54396">
                                                <rect
                                                  width="12"
                                                  height="12"
                                                  fill="white"
                                                  transform="translate(0 0.599609)"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </span>
                                      </p>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Amount</h5>
                                      <p className="text">
                                        542.52ETH
                                        <span>$2,387,066.99</span>
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                    </div>
                    <div className="maincontent">
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="2">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="second">
                                    <h5 className="hash_text">
                                      Transaction Type
                                    </h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\valuteanalysis\arrow_upword.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">Transfer</p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Date</h5>
                                    <p className="text">
                                      Aug 18, 2025 <span>07:02 PM</span>
                                    </p>
                                  </div>
                                </div>
                              </Accordion.Header>

                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parent_assets">
                                    <div className="second">
                                      <h5 className="hash_text">Name</h5>
                                      <div className="parenttextacc">
                                        <div className="token_img_prnt">
                                          <img
                                            src="\assets\landingassets\Etherium.svg"
                                            alt=""
                                            className="token_img"
                                          />
                                        </div>
                                        <p className="text">
                                          Bitcoin<span>BTC</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">From</h5>
                                      <p className="text">
                                        0xa3q...5r2{" "}
                                        <span>
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="12"
                                            height="13"
                                            viewBox="0 0 12 13"
                                            fill="none"
                                          >
                                            <g clip-path="url(#clip0_624_54396)">
                                              <path
                                                d="M10 4.59961H5C4.44772 4.59961 4 5.04732 4 5.59961V10.5996C4 11.1519 4.44772 11.5996 5 11.5996H10C10.5523 11.5996 11 11.1519 11 10.5996V5.59961C11 5.04732 10.5523 4.59961 10 4.59961Z"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                              <path
                                                d="M2 8.59961C1.45 8.59961 1 8.14961 1 7.59961V2.59961C1 2.04961 1.45 1.59961 2 1.59961H7C7.55 1.59961 8 2.04961 8 2.59961"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_624_54396">
                                                <rect
                                                  width="12"
                                                  height="12"
                                                  fill="white"
                                                  transform="translate(0 0.599609)"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="parent_assets assets_margin">
                                    <div className="third">
                                      <h5 className="hash_text">To</h5>
                                      <p className="text">
                                        0xa3q...5r2{" "}
                                        <span>
                                          <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="12"
                                            height="13"
                                            viewBox="0 0 12 13"
                                            fill="none"
                                          >
                                            <g clip-path="url(#clip0_624_54396)">
                                              <path
                                                d="M10 4.59961H5C4.44772 4.59961 4 5.04732 4 5.59961V10.5996C4 11.1519 4.44772 11.5996 5 11.5996H10C10.5523 11.5996 11 11.1519 11 10.5996V5.59961C11 5.04732 10.5523 4.59961 10 4.59961Z"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                              <path
                                                d="M2 8.59961C1.45 8.59961 1 8.14961 1 7.59961V2.59961C1 2.04961 1.45 1.59961 2 1.59961H7C7.55 1.59961 8 2.04961 8 2.59961"
                                                stroke="#464646"
                                                stroke-width="1.25"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                              />
                                            </g>
                                            <defs>
                                              <clipPath id="clip0_624_54396">
                                                <rect
                                                  width="12"
                                                  height="12"
                                                  fill="white"
                                                  transform="translate(0 0.599609)"
                                                />
                                              </clipPath>
                                            </defs>
                                          </svg>
                                        </span>
                                      </p>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Amount</h5>
                                      <p className="text">
                                        542.52ETH
                                        <span>$2,387,066.99</span>
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pagination_table">
                <div className="paginationmainss">
                  <div className="pagination__left">
                    <p className="paginationtitle">SHOWING 1-100 OF 9509</p>
                    <Dropdown>
                      <Dropdown.Toggle variant="success" id="dropdown-basic">
                        100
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
                        <Dropdown.Item href="#/action-1">200</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">300</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">400</Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <Pagination>
                    <Pagination.First className="prevbtn" />
                    <a href="#">
                      {" "}
                      <img src="\assets\exploreimgs\prv_btn.svg" alt="" />{" "}
                    </a>
                    <Pagination.Item active>{1}</Pagination.Item>

                    <Pagination.Item>{2}</Pagination.Item>
                    <Pagination.Item>{3}</Pagination.Item>

                    <Pagination.Ellipsis />
                    <Pagination.Item>{96}</Pagination.Item>

                    <a className="prev_next" href="#">
                      {" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M4.5 9L7.5 6L4.5 3"
                          stroke="#999999"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </a>
                    <Pagination.Last className="prevbtn" />
                  </Pagination>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Whaletransaction;
