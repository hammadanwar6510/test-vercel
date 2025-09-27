import React, { useEffect, useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Accordion from "react-bootstrap/Accordion";
import useMarketcapData from "../../../hooks/generichooks/useMarketCapData";


const Cryptochart = () => {
  const [key, setKey] = useState("Coins");
  const { marketData, error, loading } = useMarketcapData();
  // console.log("all cryptos here is", marketData?.All_Cryptos?.data?.coins)
  function formatPrice(value, decimals = 4) {
    const n = Number(value);
    if (!Number.isFinite(n)) return (0).toFixed(decimals);
    return n.toLocaleString(undefined, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  }
  return (
    <>
      <section className="crypto">
        <div className="small-container ">
          <div className="dastopmain">
            <div className="parenthead">
              <div className="leftside">
                <h2 className="heading">Cryptocurrency</h2>
              </div>
              <div className="rightside">
                <ul class="nav nav-tabs" id="myTab" role="tablist">
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link active"
                      id="home-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#home"
                      type="button"
                      role="tab"
                      aria-controls="home"
                      aria-selected="true"
                    >
                      Coins
                    </button>
                  </li>
                  {/* <li class="nav-item" role="presentation">
                    <button
                      class="nav-link"
                      id="profile-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#profile"
                      type="button"
                      role="tab"
                      aria-controls="profile"
                      aria-selected="false"
                    >
                      Favorites
                    </button>
                  </li>
                  <li class="nav-item" role="presentation">
                    <button
                      class="nav-link"
                      id="contact-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#contact"
                      type="button"
                      role="tab"
                      aria-controls="contact"
                      aria-selected="false"
                    >
                      Notable Portfolio
                    </button>
                  </li> */}
                </ul>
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
                          <th></th>
                          <th>#</th>
                          <th>Name </th>
                          <th>Price </th>
                          <th>1H %</th>
                          <th>24H %</th>
                          <th>7D %</th>
                          <th>Price Graph (7D)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {marketData?.All_Cryptos?.data?.coins?.map((coin, i) => {
                          return (
                            <tr key={i}>
                              <td>
                                <a href="#">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="12"
                                    height="12"
                                    viewBox="0 0 12 12"
                                    fill="none"
                                  >
                                    <g clip-path="url(#clip0_624_18766)">
                                      <path
                                        d="M5.76242 1.14745C5.78434 1.10318 5.81818 1.06591 5.86015 1.03986C5.90212 1.01381 5.95053 1 5.99992 1C6.04932 1 6.09773 1.01381 6.1397 1.03986C6.18166 1.06591 6.21551 1.10318 6.23742 1.14745L7.39242 3.48695C7.46851 3.64093 7.58083 3.77415 7.71974 3.87517C7.85864 3.9762 8.01999 4.042 8.18992 4.06695L10.7729 4.44495C10.8219 4.45204 10.8678 4.47268 10.9057 4.50455C10.9435 4.53641 10.9716 4.57822 10.9869 4.62525C11.0022 4.67228 11.0041 4.72265 10.9922 4.77067C10.9804 4.81868 10.9553 4.86242 10.9199 4.89695L9.05192 6.71595C8.92873 6.836 8.83656 6.98419 8.78334 7.14776C8.73012 7.31134 8.71745 7.48539 8.74642 7.65495L9.18742 10.2249C9.19606 10.2739 9.19078 10.3242 9.17217 10.3703C9.15357 10.4164 9.12239 10.4563 9.0822 10.4854C9.042 10.5146 8.99441 10.5319 8.94486 10.5354C8.8953 10.5388 8.84577 10.5283 8.80192 10.5049L6.49292 9.29095C6.34078 9.21106 6.17151 9.16932 5.99967 9.16932C5.82783 9.16932 5.65857 9.21106 5.50642 9.29095L3.19792 10.5049C3.15409 10.5282 3.10462 10.5386 3.05515 10.5351C3.00568 10.5316 2.95818 10.5142 2.91807 10.4851C2.87796 10.4559 2.84684 10.416 2.82825 10.3701C2.80966 10.3241 2.80435 10.2738 2.81292 10.2249L3.25342 7.65545C3.28252 7.48581 3.26992 7.31165 3.21669 7.14797C3.16347 6.9843 3.07123 6.83602 2.94792 6.71595L1.07992 4.89745C1.04422 4.86296 1.01892 4.81915 1.0069 4.77098C0.994889 4.72282 0.996642 4.67226 1.01196 4.62504C1.02728 4.57783 1.05556 4.53587 1.09356 4.50394C1.13157 4.47201 1.17778 4.4514 1.22692 4.44445L3.80942 4.06695C3.97955 4.0422 4.14112 3.97648 4.28022 3.87544C4.41931 3.77441 4.53178 3.64108 4.60792 3.48695L5.76242 1.14745Z"
                                        stroke="#141519"
                                        stroke-width="1.25"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                      />
                                    </g>
                                    <defs>
                                      <clipPath id="clip0_624_18766">
                                        <rect width="12" height="12" fill="white" />
                                      </clipPath>
                                    </defs>
                                  </svg>
                                </a>
                              </td>
                              <td>
                                <p className="hash">{i + 1}</p>
                              </td>
                              <td>
                                <a href="/coindetail">
                                  <div className="parenttbl">
                                    <div className="tokensvg">
                                      <img
                                        className="img_token_table"
                                        src={coin?.logo}
                                        alt=""
                                      />
                                    </div>
                                    <p className="paratbl">
                                      {coin?.name}<span>{coin?.symbol}</span>
                                    </p>
                                  </div>
                                </a>
                              </td>
                              <td>
                                <a href="/coindetail">
                                  <p className="paratbl">${formatPrice(coin?.price, 4)}</p>
                                </a>
                              </td>
                              <td>
                                <a href="/coindetail">
                                  <p className={parseFloat(coin.percent_change_1h) >= 0 ? "green" : "red"}> {parseFloat(coin.percent_change_1h) >= 0 ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                        fill="#16C784"
                                      />
                                    </svg>
                                  ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                        fill="#EA3943"
                                      />
                                    </svg>
                                  )}
                                    {formatPrice(coin?.percent_change_1h, 2)}%</p>
                                </a>
                              </td>

                              <td>
                                <a href="/coindetail">
                                  <p className={parseFloat(coin.percent_change_24h) >= 0 ? "green" : "red"}> {parseFloat(coin.percent_change_24h) >= 0 ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                        fill="#16C784"
                                      />
                                    </svg>
                                  ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                        fill="#EA3943"
                                      />
                                    </svg>
                                  )}
                                    {formatPrice(coin?.percent_change_24h, 2)}%</p>
                                </a>
                              </td>
                                <td>
                                <a href="/coindetail">
                                  <p className={parseFloat(coin.percent_change_7d) >= 0 ? "green" : "red"}> {parseFloat(coin.percent_change_7d) >= 0 ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34406 5.32337L4.84406 2.82337C4.82085 2.80012 4.79327 2.78169 4.76292 2.7691C4.73257 2.75652 4.70004 2.75005 4.66719 2.75005C4.63434 2.75005 4.6018 2.75652 4.57145 2.7691C4.5411 2.78169 4.51353 2.80012 4.49031 2.82337L1.99031 5.32337C1.95531 5.35833 1.93147 5.4029 1.92181 5.45142C1.91214 5.49994 1.9171 5.55024 1.93603 5.59594C1.95497 5.64165 1.98705 5.68071 2.02819 5.70817C2.06934 5.73564 2.11772 5.75028 2.16719 5.75024H7.16719C7.21666 5.75028 7.26504 5.73564 7.30618 5.70817C7.34733 5.68071 7.37941 5.64165 7.39834 5.59594C7.41728 5.55024 7.42223 5.49994 7.41257 5.45142C7.40291 5.4029 7.37907 5.35833 7.34406 5.32337Z"
                                        fill="#16C784"
                                      />
                                    </svg>
                                  ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="8" viewBox="0 0 9 8" fill="none">
                                      <path
                                        d="M7.34358 3.17688L4.84358 5.67688C4.82036 5.70012 4.79279 5.71856 4.76244 5.73114C4.73209 5.74372 4.69955 5.7502 4.6667 5.7502C4.63385 5.7502 4.60132 5.74372 4.57097 5.73114C4.54062 5.71856 4.51304 5.70012 4.48983 5.67688L1.98983 3.17688C1.95482 3.14191 1.93098 3.09735 1.92132 3.04883C1.91166 3.00031 1.91661 2.95001 1.93555 2.9043C1.95448 2.8586 1.98656 2.81954 2.02771 2.79207C2.06885 2.7646 2.11723 2.74996 2.1667 2.75H7.1667C7.21617 2.74996 7.26455 2.7646 7.3057 2.79207C7.34685 2.81954 7.37892 2.8586 7.39786 2.9043C7.41679 2.95001 7.42175 3.00031 7.41208 3.04883C7.40242 3.09735 7.37858 3.14191 7.34358 3.17688Z"
                                        fill="#EA3943"
                                      />
                                    </svg>
                                  )}
                                    {formatPrice(coin?.percent_change_7d, 2)}%</p>
                                </a>
                              </td>
                              <td >
                                <img src={coin?.sparkline_7d} alt="bnb-7d-price-graph" className={coin?.percent_change_7d > 0 ? "cnXOPt isUp" : "cnXOPt"} loading="lazy" />
                              </td>
                            </tr>
                          )
                        }
                        )
                        }
                      </tbody >
                    </table >
                  </div >
                </div >
                {/* <div className="endbutton">
    <button>
      See More Coins{" "}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="13"
        height="12"
        viewBox="0 0 13 12"
        fill="none"
      >
        <path
          d="M5 9L8 6L5 3"
          stroke="#0070C5"
          stroke-width="1.25"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
  </div> */}
              </div >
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
            </div >
          </div >
          <div className="mobileview d-none">
            <div className="mainbox">
              <div className="uppercontent">
                <h2>Cryptocurrency</h2>
              </div>
              <div className="maintabsss">
                <Tabs
                  id="controlled-tab-example"
                  activeKey={key}
                  onSelect={(k) => setKey(k)}
                  className="bannertabs"
                >
                  <Tab eventKey="Coins" title="Coins">
                    <div className="maincontent">
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Name</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\landingassets\bitcoin.svg"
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
                                    <h5 className="hash_text">Price</h5>
                                    <p className="text">$115,303.57</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="green">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 7.98493L6.26512 4.23493C6.23029 4.20007 6.18893 4.17241 6.14341 4.15353C6.09789 4.13466 6.04909 4.12495 5.99981 4.12495C5.95053 4.12495 5.90173 4.13466 5.8562 4.15353C5.81068 4.17241 5.76932 4.20007 5.73449 4.23493L1.98449 7.98493C1.93199 8.03738 1.89623 8.10422 1.88173 8.177C1.86724 8.24979 1.87467 8.32523 1.90307 8.39379C1.93148 8.46235 1.97959 8.52094 2.04131 8.56214C2.10304 8.60334 2.1756 8.6253 2.24981 8.62524H9.74981C9.82402 8.6253 9.89658 8.60334 9.9583 8.56214C10.02 8.52094 10.0681 8.46235 10.0965 8.39379C10.1249 8.32523 10.1324 8.24979 10.1179 8.177C10.1034 8.10422 10.0676 8.03738 10.0151 7.98493Z"
                                            fill="#16C784"
                                          />
                                        </svg>
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="red">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 4.76531L6.26512 8.51531C6.23029 8.55018 6.18893 8.57784 6.14341 8.59671C6.09789 8.61558 6.04909 8.6253 5.99981 8.6253C5.95053 8.6253 5.90173 8.61558 5.8562 8.59671C5.81068 8.57784 5.76932 8.55018 5.73449 8.51531L1.98449 4.76531C1.93199 4.71287 1.89623 4.64602 1.88173 4.57324C1.86724 4.50046 1.87467 4.42501 1.90307 4.35645C1.93148 4.28789 1.97959 4.22931 2.04131 4.1881C2.10304 4.1469 2.1756 4.12494 2.24981 4.125H9.74981C9.82402 4.12494 9.89658 4.1469 9.9583 4.1881C10.02 4.22931 10.0681 4.28789 10.0965 4.35645C10.1249 4.42501 10.1324 4.50046 10.1179 4.57324C10.1034 4.64602 10.0676 4.71287 10.0151 4.76531Z"
                                            fill="#EA3943"
                                          />
                                        </svg>
                                        0.46%
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="graph">
                                    <h2 className="uppertext">
                                      Price Graph (7D)
                                    </h2>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="76"
                                      height="22"
                                      viewBox="0 0 76 22"
                                      fill="none"
                                    >
                                      <path
                                        d="M7.15445 15.4594L1 14.6512V19.0115H75.6251V10.7913L71.2908 13.2835C70.4255 13.781 69.3694 13.8156 68.4734 13.3758L66.3499 12.3333C66.1014 12.2113 65.8709 12.0555 65.6651 11.8702L64.0205 10.3901C63.0549 9.52105 61.6396 9.37224 60.5144 10.0214L57.5217 11.748C57.0658 12.011 56.5488 12.1494 56.0225 12.1494H53.4874C53.1423 12.1494 52.7999 12.209 52.475 12.3254L50.3328 13.0934C49.5924 13.3588 48.7773 13.3229 48.0632 12.9933L44.5313 11.3631L41.0138 9.82041C40.6463 9.65921 40.3149 9.4259 40.0391 9.1343L36.0079 4.87139C34.9899 3.79495 33.3386 3.62277 32.1205 4.46608L29.2159 6.47697C28.3037 7.10851 27.1174 7.18501 26.1316 6.67587L23.7329 5.43701C22.3254 4.71003 20.5952 5.20277 19.7818 6.56223L16.8681 11.4323C16.4567 12.1199 15.7874 12.6144 15.0092 12.8055L12.4871 13.425C12.2637 13.4798 12.0473 13.5602 11.8423 13.6646L8.90543 15.1588C8.36551 15.4335 7.75508 15.5383 7.15445 15.4594Z"
                                        fill="url(#paint0_linear_624_57453)"
                                        fill-opacity="0.5"
                                      />
                                      <path
                                        d="M1 14.6512L7.15445 15.4594C7.75508 15.5383 8.36551 15.4335 8.90543 15.1588L11.8423 13.6646C12.0473 13.5602 12.2637 13.4798 12.4871 13.425L15.0092 12.8055C15.7874 12.6144 16.4567 12.1199 16.8681 11.4323L19.7818 6.56223C20.5952 5.20277 22.3254 4.71003 23.7329 5.43701L26.1316 6.67587C27.1174 7.18501 28.3037 7.10851 29.2159 6.47697L32.1205 4.46608C33.3386 3.62277 34.9899 3.79495 36.0079 4.87139L40.0391 9.1343C40.3149 9.4259 40.6463 9.65921 41.0138 9.82041L44.5313 11.3631L48.0632 12.9933C48.7773 13.3229 49.5924 13.3588 50.3328 13.0934L52.475 12.3254C52.7999 12.209 53.1423 12.1494 53.4874 12.1494H56.0225C56.5488 12.1494 57.0658 12.011 57.5217 11.748L60.5144 10.0214C61.6396 9.37224 63.0549 9.52105 64.0205 10.3901L65.6651 11.8702C65.8709 12.0555 66.1014 12.2113 66.3499 12.3333L68.4734 13.3758C69.3694 13.8156 70.4255 13.781 71.2908 13.2835L75.6251 10.7913"
                                        stroke="#EA3943"
                                      />
                                      <defs>
                                        <linearGradient
                                          id="paint0_linear_624_57453"
                                          x1="38.3125"
                                          y1="3"
                                          x2="38.3125"
                                          y2="19.0115"
                                          gradientUnits="userSpaceOnUse"
                                        >
                                          <stop stop-color="#EA3943" />
                                          <stop
                                            offset="1"
                                            stop-color="#EA3943"
                                            stop-opacity="0"
                                          />
                                        </linearGradient>
                                      </defs>
                                    </svg>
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
                          <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">2</h6>
                                  </div>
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
                                    <h5 className="hash_text">Price</h5>
                                    <p className="text">$115,303.57</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="green">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 7.98493L6.26512 4.23493C6.23029 4.20007 6.18893 4.17241 6.14341 4.15353C6.09789 4.13466 6.04909 4.12495 5.99981 4.12495C5.95053 4.12495 5.90173 4.13466 5.8562 4.15353C5.81068 4.17241 5.76932 4.20007 5.73449 4.23493L1.98449 7.98493C1.93199 8.03738 1.89623 8.10422 1.88173 8.177C1.86724 8.24979 1.87467 8.32523 1.90307 8.39379C1.93148 8.46235 1.97959 8.52094 2.04131 8.56214C2.10304 8.60334 2.1756 8.6253 2.24981 8.62524H9.74981C9.82402 8.6253 9.89658 8.60334 9.9583 8.56214C10.02 8.52094 10.0681 8.46235 10.0965 8.39379C10.1249 8.32523 10.1324 8.24979 10.1179 8.177C10.1034 8.10422 10.0676 8.03738 10.0151 7.98493Z"
                                            fill="#16C784"
                                          />
                                        </svg>
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="red">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 4.76531L6.26512 8.51531C6.23029 8.55018 6.18893 8.57784 6.14341 8.59671C6.09789 8.61558 6.04909 8.6253 5.99981 8.6253C5.95053 8.6253 5.90173 8.61558 5.8562 8.59671C5.81068 8.57784 5.76932 8.55018 5.73449 8.51531L1.98449 4.76531C1.93199 4.71287 1.89623 4.64602 1.88173 4.57324C1.86724 4.50046 1.87467 4.42501 1.90307 4.35645C1.93148 4.28789 1.97959 4.22931 2.04131 4.1881C2.10304 4.1469 2.1756 4.12494 2.24981 4.125H9.74981C9.82402 4.12494 9.89658 4.1469 9.9583 4.1881C10.02 4.22931 10.0681 4.28789 10.0965 4.35645C10.1249 4.42501 10.1324 4.50046 10.1179 4.57324C10.1034 4.64602 10.0676 4.71287 10.0151 4.76531Z"
                                            fill="#EA3943"
                                          />
                                        </svg>
                                        0.46%
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="graph">
                                    <h2 className="uppertext">
                                      Price Graph (7D)
                                    </h2>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="76"
                                      height="22"
                                      viewBox="0 0 76 22"
                                      fill="none"
                                    >
                                      <path
                                        d="M7.15445 15.4594L1 14.6512V19.0115H75.6251V10.7913L71.2908 13.2835C70.4255 13.781 69.3694 13.8156 68.4734 13.3758L66.3499 12.3333C66.1014 12.2113 65.8709 12.0555 65.6651 11.8702L64.0205 10.3901C63.0549 9.52105 61.6396 9.37224 60.5144 10.0214L57.5217 11.748C57.0658 12.011 56.5488 12.1494 56.0225 12.1494H53.4874C53.1423 12.1494 52.7999 12.209 52.475 12.3254L50.3328 13.0934C49.5924 13.3588 48.7773 13.3229 48.0632 12.9933L44.5313 11.3631L41.0138 9.82041C40.6463 9.65921 40.3149 9.4259 40.0391 9.1343L36.0079 4.87139C34.9899 3.79495 33.3386 3.62277 32.1205 4.46608L29.2159 6.47697C28.3037 7.10851 27.1174 7.18501 26.1316 6.67587L23.7329 5.43701C22.3254 4.71003 20.5952 5.20277 19.7818 6.56223L16.8681 11.4323C16.4567 12.1199 15.7874 12.6144 15.0092 12.8055L12.4871 13.425C12.2637 13.4798 12.0473 13.5602 11.8423 13.6646L8.90543 15.1588C8.36551 15.4335 7.75508 15.5383 7.15445 15.4594Z"
                                        fill="url(#paint0_linear_624_57453)"
                                        fill-opacity="0.5"
                                      />
                                      <path
                                        d="M1 14.6512L7.15445 15.4594C7.75508 15.5383 8.36551 15.4335 8.90543 15.1588L11.8423 13.6646C12.0473 13.5602 12.2637 13.4798 12.4871 13.425L15.0092 12.8055C15.7874 12.6144 16.4567 12.1199 16.8681 11.4323L19.7818 6.56223C20.5952 5.20277 22.3254 4.71003 23.7329 5.43701L26.1316 6.67587C27.1174 7.18501 28.3037 7.10851 29.2159 6.47697L32.1205 4.46608C33.3386 3.62277 34.9899 3.79495 36.0079 4.87139L40.0391 9.1343C40.3149 9.4259 40.6463 9.65921 41.0138 9.82041L44.5313 11.3631L48.0632 12.9933C48.7773 13.3229 49.5924 13.3588 50.3328 13.0934L52.475 12.3254C52.7999 12.209 53.1423 12.1494 53.4874 12.1494H56.0225C56.5488 12.1494 57.0658 12.011 57.5217 11.748L60.5144 10.0214C61.6396 9.37224 63.0549 9.52105 64.0205 10.3901L65.6651 11.8702C65.8709 12.0555 66.1014 12.2113 66.3499 12.3333L68.4734 13.3758C69.3694 13.8156 70.4255 13.781 71.2908 13.2835L75.6251 10.7913"
                                        stroke="#EA3943"
                                      />
                                      <defs>
                                        <linearGradient
                                          id="paint0_linear_624_57453"
                                          x1="38.3125"
                                          y1="3"
                                          x2="38.3125"
                                          y2="19.0115"
                                          gradientUnits="userSpaceOnUse"
                                        >
                                          <stop stop-color="#EA3943" />
                                          <stop
                                            offset="1"
                                            stop-color="#EA3943"
                                            stop-opacity="0"
                                          />
                                        </linearGradient>
                                      </defs>
                                    </svg>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                    </div>
                    <button className="acc_btn">
                      See More Coins{" "}
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="13"
                        height="12"
                        viewBox="0 0 13 12"
                        fill="none"
                      >
                        <path
                          d="M5 9L8 6L5 3"
                          stroke="#0070C5"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </button>
                  </Tab>{" "}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="12"
                    viewBox="0 0 13 12"
                    fill="none"
                  >
                    <path
                      d="M5 9L8 6L5 3"
                      stroke="#0070C5"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                  <Tab eventKey="Favorites" title="Favorites">
                    <div className="maincontent">
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Name</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\landingassets\bitcoin.svg"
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
                                    <h5 className="hash_text">Price</h5>
                                    <p className="text">$115,303.57</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="green">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 7.98493L6.26512 4.23493C6.23029 4.20007 6.18893 4.17241 6.14341 4.15353C6.09789 4.13466 6.04909 4.12495 5.99981 4.12495C5.95053 4.12495 5.90173 4.13466 5.8562 4.15353C5.81068 4.17241 5.76932 4.20007 5.73449 4.23493L1.98449 7.98493C1.93199 8.03738 1.89623 8.10422 1.88173 8.177C1.86724 8.24979 1.87467 8.32523 1.90307 8.39379C1.93148 8.46235 1.97959 8.52094 2.04131 8.56214C2.10304 8.60334 2.1756 8.6253 2.24981 8.62524H9.74981C9.82402 8.6253 9.89658 8.60334 9.9583 8.56214C10.02 8.52094 10.0681 8.46235 10.0965 8.39379C10.1249 8.32523 10.1324 8.24979 10.1179 8.177C10.1034 8.10422 10.0676 8.03738 10.0151 7.98493Z"
                                            fill="#16C784"
                                          />
                                        </svg>
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="red">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 4.76531L6.26512 8.51531C6.23029 8.55018 6.18893 8.57784 6.14341 8.59671C6.09789 8.61558 6.04909 8.6253 5.99981 8.6253C5.95053 8.6253 5.90173 8.61558 5.8562 8.59671C5.81068 8.57784 5.76932 8.55018 5.73449 8.51531L1.98449 4.76531C1.93199 4.71287 1.89623 4.64602 1.88173 4.57324C1.86724 4.50046 1.87467 4.42501 1.90307 4.35645C1.93148 4.28789 1.97959 4.22931 2.04131 4.1881C2.10304 4.1469 2.1756 4.12494 2.24981 4.125H9.74981C9.82402 4.12494 9.89658 4.1469 9.9583 4.1881C10.02 4.22931 10.0681 4.28789 10.0965 4.35645C10.1249 4.42501 10.1324 4.50046 10.1179 4.57324C10.1034 4.64602 10.0676 4.71287 10.0151 4.76531Z"
                                            fill="#EA3943"
                                          />
                                        </svg>
                                        0.46%
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="graph">
                                    <h2 className="uppertext">
                                      Price Graph (7D)
                                    </h2>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="76"
                                      height="22"
                                      viewBox="0 0 76 22"
                                      fill="none"
                                    >
                                      <path
                                        d="M7.15445 15.4594L1 14.6512V19.0115H75.6251V10.7913L71.2908 13.2835C70.4255 13.781 69.3694 13.8156 68.4734 13.3758L66.3499 12.3333C66.1014 12.2113 65.8709 12.0555 65.6651 11.8702L64.0205 10.3901C63.0549 9.52105 61.6396 9.37224 60.5144 10.0214L57.5217 11.748C57.0658 12.011 56.5488 12.1494 56.0225 12.1494H53.4874C53.1423 12.1494 52.7999 12.209 52.475 12.3254L50.3328 13.0934C49.5924 13.3588 48.7773 13.3229 48.0632 12.9933L44.5313 11.3631L41.0138 9.82041C40.6463 9.65921 40.3149 9.4259 40.0391 9.1343L36.0079 4.87139C34.9899 3.79495 33.3386 3.62277 32.1205 4.46608L29.2159 6.47697C28.3037 7.10851 27.1174 7.18501 26.1316 6.67587L23.7329 5.43701C22.3254 4.71003 20.5952 5.20277 19.7818 6.56223L16.8681 11.4323C16.4567 12.1199 15.7874 12.6144 15.0092 12.8055L12.4871 13.425C12.2637 13.4798 12.0473 13.5602 11.8423 13.6646L8.90543 15.1588C8.36551 15.4335 7.75508 15.5383 7.15445 15.4594Z"
                                        fill="url(#paint0_linear_624_57453)"
                                        fill-opacity="0.5"
                                      />
                                      <path
                                        d="M1 14.6512L7.15445 15.4594C7.75508 15.5383 8.36551 15.4335 8.90543 15.1588L11.8423 13.6646C12.0473 13.5602 12.2637 13.4798 12.4871 13.425L15.0092 12.8055C15.7874 12.6144 16.4567 12.1199 16.8681 11.4323L19.7818 6.56223C20.5952 5.20277 22.3254 4.71003 23.7329 5.43701L26.1316 6.67587C27.1174 7.18501 28.3037 7.10851 29.2159 6.47697L32.1205 4.46608C33.3386 3.62277 34.9899 3.79495 36.0079 4.87139L40.0391 9.1343C40.3149 9.4259 40.6463 9.65921 41.0138 9.82041L44.5313 11.3631L48.0632 12.9933C48.7773 13.3229 49.5924 13.3588 50.3328 13.0934L52.475 12.3254C52.7999 12.209 53.1423 12.1494 53.4874 12.1494H56.0225C56.5488 12.1494 57.0658 12.011 57.5217 11.748L60.5144 10.0214C61.6396 9.37224 63.0549 9.52105 64.0205 10.3901L65.6651 11.8702C65.8709 12.0555 66.1014 12.2113 66.3499 12.3333L68.4734 13.3758C69.3694 13.8156 70.4255 13.781 71.2908 13.2835L75.6251 10.7913"
                                        stroke="#EA3943"
                                      />
                                      <defs>
                                        <linearGradient
                                          id="paint0_linear_624_57453"
                                          x1="38.3125"
                                          y1="3"
                                          x2="38.3125"
                                          y2="19.0115"
                                          gradientUnits="userSpaceOnUse"
                                        >
                                          <stop stop-color="#EA3943" />
                                          <stop
                                            offset="1"
                                            stop-color="#EA3943"
                                            stop-opacity="0"
                                          />
                                        </linearGradient>
                                      </defs>
                                    </svg>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                    </div>
                  </Tab>
                  <Tab eventKey="Notable Portfolio" title="Notable Portfolio">
                    <div className="maincontent">
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="0">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Name</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\landingassets\bitcoin.svg"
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
                                    <h5 className="hash_text">Price</h5>
                                    <p className="text">$115,303.57</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="green">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 7.98493L6.26512 4.23493C6.23029 4.20007 6.18893 4.17241 6.14341 4.15353C6.09789 4.13466 6.04909 4.12495 5.99981 4.12495C5.95053 4.12495 5.90173 4.13466 5.8562 4.15353C5.81068 4.17241 5.76932 4.20007 5.73449 4.23493L1.98449 7.98493C1.93199 8.03738 1.89623 8.10422 1.88173 8.177C1.86724 8.24979 1.87467 8.32523 1.90307 8.39379C1.93148 8.46235 1.97959 8.52094 2.04131 8.56214C2.10304 8.60334 2.1756 8.6253 2.24981 8.62524H9.74981C9.82402 8.6253 9.89658 8.60334 9.9583 8.56214C10.02 8.52094 10.0681 8.46235 10.0965 8.39379C10.1249 8.32523 10.1324 8.24979 10.1179 8.177C10.1034 8.10422 10.0676 8.03738 10.0151 7.98493Z"
                                            fill="#16C784"
                                          />
                                        </svg>
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>1H %</h6>
                                      <h5 className="red">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="12"
                                          height="12"
                                          viewBox="0 0 12 12"
                                          fill="none"
                                        >
                                          <path
                                            d="M10.0151 4.76531L6.26512 8.51531C6.23029 8.55018 6.18893 8.57784 6.14341 8.59671C6.09789 8.61558 6.04909 8.6253 5.99981 8.6253C5.95053 8.6253 5.90173 8.61558 5.8562 8.59671C5.81068 8.57784 5.76932 8.55018 5.73449 8.51531L1.98449 4.76531C1.93199 4.71287 1.89623 4.64602 1.88173 4.57324C1.86724 4.50046 1.87467 4.42501 1.90307 4.35645C1.93148 4.28789 1.97959 4.22931 2.04131 4.1881C2.10304 4.1469 2.1756 4.12494 2.24981 4.125H9.74981C9.82402 4.12494 9.89658 4.1469 9.9583 4.1881C10.02 4.22931 10.0681 4.28789 10.0965 4.35645C10.1249 4.42501 10.1324 4.50046 10.1179 4.57324C10.1034 4.64602 10.0676 4.71287 10.0151 4.76531Z"
                                            fill="#EA3943"
                                          />
                                        </svg>
                                        0.46%
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="graph">
                                    <h2 className="uppertext">
                                      Price Graph (7D)
                                    </h2>
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      width="76"
                                      height="22"
                                      viewBox="0 0 76 22"
                                      fill="none"
                                    >
                                      <path
                                        d="M7.15445 15.4594L1 14.6512V19.0115H75.6251V10.7913L71.2908 13.2835C70.4255 13.781 69.3694 13.8156 68.4734 13.3758L66.3499 12.3333C66.1014 12.2113 65.8709 12.0555 65.6651 11.8702L64.0205 10.3901C63.0549 9.52105 61.6396 9.37224 60.5144 10.0214L57.5217 11.748C57.0658 12.011 56.5488 12.1494 56.0225 12.1494H53.4874C53.1423 12.1494 52.7999 12.209 52.475 12.3254L50.3328 13.0934C49.5924 13.3588 48.7773 13.3229 48.0632 12.9933L44.5313 11.3631L41.0138 9.82041C40.6463 9.65921 40.3149 9.4259 40.0391 9.1343L36.0079 4.87139C34.9899 3.79495 33.3386 3.62277 32.1205 4.46608L29.2159 6.47697C28.3037 7.10851 27.1174 7.18501 26.1316 6.67587L23.7329 5.43701C22.3254 4.71003 20.5952 5.20277 19.7818 6.56223L16.8681 11.4323C16.4567 12.1199 15.7874 12.6144 15.0092 12.8055L12.4871 13.425C12.2637 13.4798 12.0473 13.5602 11.8423 13.6646L8.90543 15.1588C8.36551 15.4335 7.75508 15.5383 7.15445 15.4594Z"
                                        fill="url(#paint0_linear_624_57453)"
                                        fill-opacity="0.5"
                                      />
                                      <path
                                        d="M1 14.6512L7.15445 15.4594C7.75508 15.5383 8.36551 15.4335 8.90543 15.1588L11.8423 13.6646C12.0473 13.5602 12.2637 13.4798 12.4871 13.425L15.0092 12.8055C15.7874 12.6144 16.4567 12.1199 16.8681 11.4323L19.7818 6.56223C20.5952 5.20277 22.3254 4.71003 23.7329 5.43701L26.1316 6.67587C27.1174 7.18501 28.3037 7.10851 29.2159 6.47697L32.1205 4.46608C33.3386 3.62277 34.9899 3.79495 36.0079 4.87139L40.0391 9.1343C40.3149 9.4259 40.6463 9.65921 41.0138 9.82041L44.5313 11.3631L48.0632 12.9933C48.7773 13.3229 49.5924 13.3588 50.3328 13.0934L52.475 12.3254C52.7999 12.209 53.1423 12.1494 53.4874 12.1494H56.0225C56.5488 12.1494 57.0658 12.011 57.5217 11.748L60.5144 10.0214C61.6396 9.37224 63.0549 9.52105 64.0205 10.3901L65.6651 11.8702C65.8709 12.0555 66.1014 12.2113 66.3499 12.3333L68.4734 13.3758C69.3694 13.8156 70.4255 13.781 71.2908 13.2835L75.6251 10.7913"
                                        stroke="#EA3943"
                                      />
                                      <defs>
                                        <linearGradient
                                          id="paint0_linear_624_57453"
                                          x1="38.3125"
                                          y1="3"
                                          x2="38.3125"
                                          y2="19.0115"
                                          gradientUnits="userSpaceOnUse"
                                        >
                                          <stop stop-color="#EA3943" />
                                          <stop
                                            offset="1"
                                            stop-color="#EA3943"
                                            stop-opacity="0"
                                          />
                                        </linearGradient>
                                      </defs>
                                    </svg>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                    </div>
                  </Tab>
                </Tabs>
              </div>
            </div>
          </div>
        </div >
      </section >
    </>
  );
};

export default Cryptochart;
