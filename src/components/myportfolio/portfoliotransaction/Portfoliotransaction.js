import React, { useState } from "react";
import Accordion from "react-bootstrap/Accordion";
import { Dropdown, Pagination } from "react-bootstrap";
const Portfoliotransaction = () => {
  return (
    <>
      <section className="assets_table portfolio_transaction">
        <div className="portfolio_transaction_container">
          <div className="dastopmain desktop_view_assets">
            <div className="parenthead">
              <div className="leftside">
                <h2 className="heading">Transactions</h2>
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
                          <th>Address</th>
                          <th>Amount</th>
                          <th>Fees</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\Recived.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Recived</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\Recived.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Recived</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\Recived.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Recived</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\Recived.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Recived</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\send.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Send</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\send.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Send</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="parenttbl">
                              <div className="tokensvg">
                                <img
                                  className="img_token_table"
                                  src="\assets\valuteanalysis\send.svg"
                                  alt=""
                                />
                              </div>
                              <p className="paratbl">Send</p>
                            </div>
                          </td>
                          <td>
                            <div className="tbale_last_sec">
                              <p className="paratbl">Aug 18, 2025</p>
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
                                <g clip-path="url(#clip0_624_35976)">
                                  <path
                                    d="M10.5 4.2002H5.5C4.94772 4.2002 4.5 4.64791 4.5 5.2002V10.2002C4.5 10.7525 4.94772 11.2002 5.5 11.2002H10.5C11.0523 11.2002 11.5 10.7525 11.5 10.2002V5.2002C11.5 4.64791 11.0523 4.2002 10.5 4.2002Z"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M2.5 8.2002C1.95 8.2002 1.5 7.7502 1.5 7.2002V2.2002C1.5 1.6502 1.95 1.2002 2.5 1.2002H7.5C8.05 1.2002 8.5 1.6502 8.5 2.2002"
                                    stroke="#464646"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_624_35976">
                                    <rect
                                      width="12"
                                      height="12"
                                      fill="white"
                                      transform="translate(0.5 0.200195)"
                                    />
                                  </clipPath>
                                </defs>
                              </svg>
                            </div>
                          </td>
                          <td>0.02514 ETH</td>
                          <td>0.00056 ETH</td>
                          <td>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M14.5 8.86686V12.8669C14.5 13.2205 14.3595 13.5596 14.1095 13.8097C13.8594 14.0597 13.5203 14.2002 13.1667 14.2002H3.83333C3.47971 14.2002 3.14057 14.0597 2.89052 13.8097C2.64048 13.5596 2.5 13.2205 2.5 12.8669V3.53353C2.5 3.17991 2.64048 2.84077 2.89052 2.59072C3.14057 2.34067 3.47971 2.2002 3.83333 2.2002H7.83333"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M14.5 2.2002L8.5 8.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 2.2002H14.5V6.2002"
                                stroke="#464646"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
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
              <div
                class="tab-pane fade"
                id="profile"
                role="tabpanel"
                aria-labelledby="profile-tab"
              >
                ...
              </div>
              <div
                class="tab-pane fade"
                id="contact"
                role="tabpanel"
                aria-labelledby="contact-tab"
              >
                ...
              </div>
            </div>
          </div>
          <div className="mobileview_assets d-none">
            <div className="mainbox">
              <div className="uppercontent">
                <h2>Transactions</h2>
                <div className="drop_main_mobile">
                  <div className="rightside">
                    <Dropdown>
                      <Dropdown.Toggle variant="success" id="dropdown-basic">
                        All Type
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
                        <Dropdown.Item href="#/action-1">
                          TRON(TRC)
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-2">BRC-20</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">TRC-20</Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                  <div className="rightside">
                    <Dropdown>
                      <Dropdown.Toggle variant="success" id="dropdown-basic">
                        All Chains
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
                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">
                          Another action
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-3">
                          Something else
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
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
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">Recived</p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Date</h5>
                                    <p className="text">
                                      Aug 18, 2025{" "}
                                      <span className="span_text">
                                        07:02 PM
                                      </span>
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
                                          Etherium<span>ETH</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Address</h5>

                                      <p className="text">
                                        <span className="text_from">From:</span>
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
                                      <h5 className="hash_text">Amount</h5>
                                      <p className="text">0.02514 ETH</p>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Fees</h5>
                                      <p className="text">0.00056 ETH</p>
                                    </div>
                                  </div>
                                  <div className="parent_assets assets_margin">
                                    <div className="second">
                                      <a href="#">
                                        <img
                                          src="\assets\valuteanalysis\share_svg.svg"
                                          alt=""
                                        />
                                      </a>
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
                                          src="\assets\valuteanalysis\send.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">Send</p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Date</h5>
                                    <p className="text">
                                      Aug 18, 2025{" "}
                                      <span className="span_text">
                                        07:02 PM
                                      </span>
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
                                          Etherium<span>ETH</span>
                                        </p>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Address</h5>

                                      <p className="text">
                                        <span className="text_from">From:</span>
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
                                      <h5 className="hash_text">Amount</h5>
                                      <p className="text">0.02514 ETH</p>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Fees</h5>
                                      <p className="text">0.00056 ETH</p>
                                    </div>
                                  </div>
                                  <div className="parent_assets assets_margin">
                                    <div className="second">
                                      <a href="#">
                                        <img
                                          src="\assets\valuteanalysis\share_svg.svg"
                                          alt=""
                                        />
                                      </a>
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

export default Portfoliotransaction;
