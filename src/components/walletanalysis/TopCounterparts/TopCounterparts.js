import React, { useState } from "react";
import Pagination from "react-bootstrap/Pagination";
import Dropdown from "react-bootstrap/Dropdown";
import Accordion from "react-bootstrap/Accordion";

const TopCounterparts = () => {
  const [tabs, setTabs] = useState("all");
  const [activeTab, setActiveTab] = useState("1D");
  const tabes = ["1H", "1D", "7D", "1M", "All"];
  const [key, setKey] = useState("Coins");
  const tableData = [
    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },
    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },
    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },
    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },
    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },

    {
      name: "Lido:",
      symbol: "Execution Layer Reward Vault (0x388)",
      logo: "/assets/valuteanalysis/lido.svg",
      chain: "Ethereum",
      chainimg: "/assets/landingassets/Etherium.svg",
      tx: 39,
      amount: "$1.25M",
    },
  ];

  const RedGraph = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="76"
      height="16"
      viewBox="0 0 76 16"
      fill="none"
    >
      <path
        d="M6.52945 12.4537L0.375 11.6455V16.0058H75.0001V7.78557L70.6658 10.2778C69.8005 10.7753 68.7444 10.8099 67.8484 10.37L65.7249 9.32761C65.4764 9.20558 65.2459 9.04973 65.0401 8.86449L63.3955 7.38435C62.4299 6.51532 61.0146 6.3665 59.8894 7.01568L56.8967 8.74225C56.4408 9.00524 55.9238 9.14369 55.3975 9.14369H52.8624C52.5173 9.14369 52.1749 9.20322 51.85 9.31967L49.7078 10.0877C48.9674 10.3531 48.1523 10.3171 47.4382 9.98752L43.9063 8.35741L40.3888 6.81467C40.0213 6.65347 39.6899 6.42017 39.4141 6.12857L35.3829 1.86565C34.3649 0.789209 32.7136 0.617037 31.4955 1.46034L28.5909 3.47123C27.6787 4.10277 26.4924 4.17928 25.5066 3.67014L23.1079 2.43127C21.7004 1.7043 19.9702 2.19704 19.1568 3.5565L16.2431 8.42661C15.8317 9.1142 15.1624 9.60865 14.3842 9.79977L11.8621 10.4192C11.6387 10.4741 11.4223 10.5545 11.2173 10.6588L8.28043 12.153C7.74051 12.4277 7.13008 12.5325 6.52945 12.4537Z"
        fill="url(#paint0_linear_red)"
        fillOpacity="0.5"
      />
      <path
        d="M0.375 11.6455L6.52945 12.4537C7.13008 12.5325 7.74051 12.4277 8.28043 12.153L11.2173 10.6588C11.4223 10.5545 11.6387 10.4741 11.8621 10.4192L14.3842 9.79977C15.1624 9.60865 15.8317 9.1142 16.2431 8.42661L19.1568 3.5565C19.9702 2.19704 21.7004 1.7043 23.1079 2.43127L25.5066 3.67014C26.4924 4.17928 27.6787 4.10277 28.5909 3.47123L31.4955 1.46034C32.7136 0.617037 34.3649 0.789209 35.3829 1.86565L39.4141 6.12857C39.6899 6.42016 40.0213 6.65347 40.3888 6.81467L43.9063 8.35741L47.4382 9.98752C48.1523 10.3171 48.9674 10.3531 49.7078 10.0877L51.85 9.31967C52.1749 9.20322 52.5173 9.14369 52.8624 9.14369H55.3975C55.9238 9.14369 56.4408 9.00524 56.8967 8.74225L59.8894 7.01568C61.0146 6.3665 62.4299 6.51531 63.3955 7.38435L65.0401 8.86449C65.2459 9.04973 65.4764 9.20558 65.7249 9.32761L67.8484 10.37C68.7444 10.8099 69.8005 10.7753 70.6658 10.2778L75.0001 7.78557"
        stroke="#EA3943"
      />
      <defs>
        <linearGradient
          id="paint0_linear_red"
          x1="37.6875"
          y1="-0.0057373"
          x2="37.6875"
          y2="16.0058"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#EA3943" />
          <stop offset="1" stopColor="#EA3943" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );

  const GreenGraph = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="76"
      height="16"
      viewBox="0 0 76 16"
      fill="none"
    >
      <path
        d="M6.52945 12.4537L0.375 11.6455V16.0058H75.0001V7.78557L70.6658 10.2778C69.8005 10.7753 68.7444 10.8099 67.8484 10.37L65.7249 9.32761C65.4764 9.20558 65.2459 9.04973 65.0401 8.86449L63.3955 7.38435C62.4299 6.51532 61.0146 6.3665 59.8894 7.01568L56.8967 8.74225C56.4408 9.00524 55.9238 9.14369 55.3975 9.14369H52.8624C52.5173 9.14369 52.1749 9.20322 51.85 9.31967L49.7078 10.0877C48.9674 10.3531 48.1523 10.3171 47.4382 9.98752L43.9063 8.35741L40.3888 6.81467C40.0213 6.65347 39.6899 6.42017 39.4141 6.12857L35.3829 1.86565C34.3649 0.789209 32.7136 0.617037 31.4955 1.46034L28.5909 3.47123C27.6787 4.10277 26.4924 4.17928 25.5066 3.67014L23.1079 2.43127C21.7004 1.7043 19.9702 2.19704 19.1568 3.5565L16.2431 8.42661C15.8317 9.1142 15.1624 9.60865 14.3842 9.79977L11.8621 10.4192C11.6387 10.4741 11.4223 10.5545 11.2173 10.6588L8.28043 12.153C7.74051 12.4277 7.13008 12.5325 6.52945 12.4537Z"
        fill="url(#paint0_linear_green)"
        fillOpacity="0.5"
      />
      <path
        d="M0.375 11.6455L6.52945 12.4537C7.13008 12.5325 7.74051 12.4277 8.28043 12.153L11.2173 10.6588C11.4223 10.5545 11.6387 10.4741 11.8621 10.4192L14.3842 9.79977C15.1624 9.60865 15.8317 9.1142 16.2431 8.42661L19.1568 3.5565C19.9702 2.19704 21.7004 1.7043 23.1079 2.43127L25.5066 3.67014C26.4924 4.17928 27.6787 4.10277 28.5909 3.47123L31.4955 1.46034C32.7136 0.617037 34.3649 0.789209 35.3829 1.86565L39.4141 6.12857C39.6899 6.42016 40.0213 6.65347 40.3888 6.81467L43.9063 8.35741L47.4382 9.98752C48.1523 10.3171 48.9674 10.3531 49.7078 10.0877L51.85 9.31967C52.1749 9.20322 52.5173 9.14369 52.8624 9.14369H55.3975C55.9238 9.14369 56.4408 9.00524 56.8967 8.74225L59.8894 7.01568C61.0146 6.3665 62.4299 6.51531 63.3955 7.38435L65.0401 8.86449C65.2459 9.04973 65.4764 9.20558 65.7249 9.32761L67.8484 10.37C68.7444 10.8099 69.8005 10.7753 70.6658 10.2778L75.0001 7.78557"
        stroke="#16C784"
      />
      <defs>
        <linearGradient
          id="paint0_linear_green"
          x1="37.6875"
          y1="-0.0057373"
          x2="37.6875"
          y2="16.0058"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#16C784" />
          <stop offset="1" stopColor="#16C784" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <>
      <section className="counterparts">
        <div className="medium-container">
          <div className="prnt_topcounter">
            <div className="counterparts__top">
              <h3 className="counterparts__heading">Top Counterparts</h3>
              <Dropdown>
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                  Time{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                  >
                    <path
                      d="M3.5 4.7002L6.5 7.7002L9.5 4.7002"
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

              <Dropdown>
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                  All Chains{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                  >
                    <path
                      d="M3.5 4.7002L6.5 7.7002L9.5 4.7002"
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
            <div className="desktop_tabs">
              <div className="counterparts__tabs">
                <div className="tabs__left">
                  <span
                    className={`${tabs === "all" ? "active" : ""}`}
                    onClick={() => setTabs("all")}
                  >
                    All
                  </span>
                  <span
                    className={`${tabs === "in" ? "active" : ""}`}
                    onClick={() => setTabs("in")}
                  >
                    In
                  </span>
                  <span
                    className={`${tabs === "out" ? "active" : ""}`}
                    onClick={() => setTabs("out")}
                  >
                    Out
                  </span>
                </div>
                <div className="tabs__right">
                  <Dropdown>
                    <Dropdown.Toggle variant="success" id="dropdown-basic">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 15 15"
                        fill="none"
                      >
                        <path
                          d="M6.33345 11.8669C6.3334 11.9753 6.36355 12.0815 6.42053 12.1738C6.47751 12.266 6.55906 12.3405 6.65603 12.3889L7.8227 12.9723C7.91165 13.0167 8.0105 13.0377 8.10984 13.0332C8.20918 13.0287 8.30573 12.9989 8.3903 12.9466C8.47487 12.8943 8.54467 12.8212 8.59306 12.7343C8.64145 12.6474 8.66683 12.5496 8.66678 12.4502V8.36686C8.66691 8.07775 8.77439 7.79899 8.96837 7.58461L13.1818 2.92436C13.2573 2.84069 13.307 2.73693 13.3248 2.62563C13.3426 2.51433 13.3277 2.40026 13.2821 2.29721C13.2364 2.19416 13.1619 2.10654 13.0675 2.04496C12.9731 1.98338 12.8628 1.95046 12.7501 1.9502H2.25012C2.1373 1.95024 2.02692 1.98299 1.93234 2.04448C1.83777 2.10598 1.76305 2.19358 1.71724 2.29667C1.67144 2.39977 1.65651 2.51393 1.67426 2.62534C1.69202 2.73675 1.7417 2.84061 1.81728 2.92436L6.03186 7.58461C6.22584 7.79899 6.33332 8.07775 6.33345 8.36686V11.8669Z"
                          stroke="#616161"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>{" "}
                      Filters{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="13"
                        viewBox="0 0 13 13"
                        fill="none"
                      >
                        <path
                          d="M3.5 4.7002L6.5 7.7002L9.5 4.7002"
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
                  <div className="timeperiod">
                    {tabes.map((tab) => (
                      <span
                        key={tab}
                        className={activeTab === tab ? "active" : ""}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="mobiletabs">
              <div className="counterparts__tabs">
                <div className="tabs__left">
                  <span
                    className={`${tabs === "all" ? "active" : ""}`}
                    onClick={() => setTabs("all")}
                  >
                    All
                  </span>
                  <span
                    className={`${tabs === "in" ? "active" : ""}`}
                    onClick={() => setTabs("in")}
                  >
                    In
                  </span>
                  <span
                    className={`${tabs === "out" ? "active" : ""}`}
                    onClick={() => setTabs("out")}
                  >
                    Out
                  </span>
                </div>
                <div className="">
                  <div className="timeperiod">
                    {tabes.map((tab) => (
                      <span
                        key={tab}
                        className={activeTab === tab ? "active" : ""}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <Dropdown>
                <Dropdown.Toggle variant="success" id="dropdown-basic">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M6.33345 11.8669C6.3334 11.9753 6.36355 12.0815 6.42053 12.1738C6.47751 12.266 6.55906 12.3405 6.65603 12.3889L7.8227 12.9723C7.91165 13.0167 8.0105 13.0377 8.10984 13.0332C8.20918 13.0287 8.30573 12.9989 8.3903 12.9466C8.47487 12.8943 8.54467 12.8212 8.59306 12.7343C8.64145 12.6474 8.66683 12.5496 8.66678 12.4502V8.36686C8.66691 8.07775 8.77439 7.79899 8.96837 7.58461L13.1818 2.92436C13.2573 2.84069 13.307 2.73693 13.3248 2.62563C13.3426 2.51433 13.3277 2.40026 13.2821 2.29721C13.2364 2.19416 13.1619 2.10654 13.0675 2.04496C12.9731 1.98338 12.8628 1.95046 12.7501 1.9502H2.25012C2.1373 1.95024 2.02692 1.98299 1.93234 2.04448C1.83777 2.10598 1.76305 2.19358 1.71724 2.29667C1.67144 2.39977 1.65651 2.51393 1.67426 2.62534C1.69202 2.73675 1.7417 2.84061 1.81728 2.92436L6.03186 7.58461C6.22584 7.79899 6.33332 8.07775 6.33345 8.36686V11.8669Z"
                      stroke="#616161"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>{" "}
                  Filters{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                  >
                    <path
                      d="M3.5 4.7002L6.5 7.7002L9.5 4.7002"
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
            {tabs === "all" ? (
              <>
                <div className="desktopview_data">
                  <div className="top-table  counterparts__table">
                    <table>
                      <thead>
                        <tr>
                          <th>
                            <div className="first__row">
                              <p>Entity</p>
                              <a href="#">(Group by Entity)</a>
                            </div>
                          </th>
                          <th>Chain</th>
                          <th>TX</th>
                          <th>USD Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tableData.map((data, i) => (
                          <tr className="table_row" key={i}>
                            <td className="coin_detail">
                              <div className="inner_cnt_table_top">
                                <div className="logo_prnt">
                                  <img
                                    className="logo_img_img"
                                    src={data.logo}
                                    alt={data.name}
                                    width="20"
                                  />
                                </div>
                                <p className="text_table_top">{data.name} </p>
                                <span className="entity__span">
                                  {data.symbol}
                                </span>
                              </div>
                            </td>
                            <td>
                              <div className="chain">
                                <div className="prnt_token_igm_prnt">
                                  <img
                                    className="img_token"
                                    src={data.chainimg}
                                    alt=""
                                  />
                                </div>
                                <p className="tablep">{data.chain}</p>
                              </div>
                            </td>
                            <td>
                              <p className="tablep">{data.tx}</p>
                            </td>
                            <td>
                              <p className="tablep">{data.amount}</p>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="maintabsss mobileviewdata">
                  <div id="controlled-tab-example" className="bannertabs">
                    <div
                      className="acc_prnt_main"
                      eventKey="Coins"
                      title="Coins"
                    >
                      <div className="maincontent">
                        <div className="parentacc">
                          <div className="mainacc">
                            <Accordion defaultActiveKey="1">
                              <Accordion.Item eventKey="0">
                                <Accordion.Header>
                                  <div className="parent">
                                    <div className="second">
                                      <div className="first__row">
                                        <p className="entety_text">Entity</p>
                                        <a className="text_link" href="#">
                                          (Group by Entity)
                                        </a>
                                      </div>
                                      <div className="inner_cnt_table_top">
                                        <div className="logo_prnt">
                                          <img
                                            className="logo_img_img"
                                            src="/assets/valuteanalysis/lido.svg"
                                          />
                                        </div>
                                        <p className="text_table_top">Lido:</p>
                                        <span className="entity__span">
                                          Execution Lay...
                                        </span>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Chain</h5>
                                      <div className="parenttextacc">
                                        <div className="token_img_prnt">
                                          <img
                                            src="/assets/landingassets/Etherium.svg"
                                            alt=""
                                            className="token_img"
                                          />
                                        </div>
                                        <p className="text">Ethereum</p>
                                      </div>
                                    </div>
                                  </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                  <div className="contentwrapper">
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
                            <Accordion defaultActiveKey="1">
                              <Accordion.Item eventKey="0">
                                <Accordion.Header>
                                  <div className="parent">
                                    <div className="second">
                                      <div className="first__row">
                                        <p className="entety_text">Entity</p>
                                        <a className="text_link" href="#">
                                          (Group by Entity)
                                        </a>
                                      </div>
                                      <div className="inner_cnt_table_top">
                                        <div className="logo_prnt">
                                          <img
                                            className="logo_img_img"
                                            src="\assets\valuteanalysis\percent_img.svg"
                                          />
                                        </div>
                                        <p className="text_table_top">Lido:</p>
                                        <span className="entity__span">
                                          Fee Recipient (0x3...0)
                                        </span>
                                      </div>
                                    </div>
                                    <div className="third">
                                      <h5 className="hash_text">Chain</h5>
                                      <div className="parenttextacc">
                                        <div className="token_img_prnt">
                                          <img
                                            src="/assets/landingassets/Etherium.svg"
                                            alt=""
                                            className="token_img"
                                          />
                                        </div>
                                        <p className="text">Ethereum</p>
                                      </div>
                                    </div>
                                  </div>
                                </Accordion.Header>
                                <Accordion.Body>
                                  <div className="contentwrapper">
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
                        <img
                          src="\assets\exploreimgs\prv_btn.svg"
                          alt=""
                        />{" "}
                      </a>
                      <Pagination.Item active>{1}</Pagination.Item>

                      <Pagination.Item>{2}</Pagination.Item>
                      <Pagination.Item>{3}</Pagination.Item>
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
              </>
            ) : (
              ""
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default TopCounterparts;
