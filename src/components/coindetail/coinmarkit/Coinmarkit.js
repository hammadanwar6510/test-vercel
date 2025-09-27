import React, { useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import Accordion from "react-bootstrap/Accordion";
const Coinmarkit = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [key, setKey] = useState("Coins");
  const [keysec, setKeysec] = useState("Coinses");
  const [mainTab, setMainTab] = useState("all"); // all | cex | dex
  const [subTab, setSubTab] = useState("spot"); // spot | perpetual | futures

  const handleMainClick = (tab) => {
    setMainTab(tab);

    // Sync rules
    if (tab === "all" || tab === "cex" || tab === "dex") {
      setSubTab("spot"); // Auto select Spot
    }
  };
  return (
    <>
      <section className="coin_markit " to="markets">
        <div className="coin_container ">
          <div className="dastopmain">
            <div className="parenthead">
              <div className="leftside">
                <h2 className="heading">Bitcoin Markets</h2>
              </div>
              <div className="rightside">
                <ul className="nav nav-tabs" role="tablist">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        mainTab === "all" ? "active" : ""
                      }`}
                      onClick={() => handleMainClick("all")}
                    >
                      All
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        mainTab === "cex" ? "active" : ""
                      }`}
                      onClick={() => handleMainClick("cex")}
                    >
                      CEX
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        mainTab === "dex" ? "active" : ""
                      }`}
                      onClick={() => handleMainClick("dex")}
                    >
                      DEX
                    </button>
                  </li>
                </ul>
              </div>

              {/* Second Tabs */}
              <div className="rightside">
                <ul className="nav nav-tabs" role="tablist">
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        subTab === "spot" ? "active" : ""
                      }`}
                      onClick={() => setSubTab("spot")}
                    >
                      Spot
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        subTab === "perpetual" ? "active" : ""
                      }`}
                      onClick={() => setSubTab("perpetual")}
                    >
                      Perpetual
                    </button>
                  </li>
                  <li className="nav-item">
                    <button
                      className={`nav-link ${
                        subTab === "futures" ? "active" : ""
                      }`}
                      onClick={() => setSubTab("futures")}
                    >
                      Futures
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="tab-content mt-3">
              {subTab === "spot" && (
                <div className="tab-pane active">
                  <div className="desktop_view">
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
                                  <th>#</th>
                                  <th>Exchange </th>
                                  <th>Pair </th>
                                  <th>Price</th>
                                  <th>+2 Depth</th>
                                  <th>12 Depth</th>
                                  <th>24h Vol.</th>
                                  <th>Vol. %</th>
                                  <th>Confidence</th>
                                  <th>Updated</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>1</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>2</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>
                                    <p className="paratbl">BTC/FDUSD</p>
                                  </td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>3</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\crypto.com.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Crypto.com<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>4</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\coinbase.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Coinbase<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>1hr ago</td>
                                </tr>
                                <tr>
                                  <td>5</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\huboi.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Huobi<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mobileview_coinmarkite ">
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
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="1">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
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
              )}
              {subTab === "perpetual" && (
                <div className="tab-pane active">
                  <div className="desktop_view">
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
                                  <th>#</th>
                                  <th>Exchange </th>
                                  <th>Pair </th>
                                  <th>Price</th>
                                  <th>+2 Depth</th>
                                  <th>12 Depth</th>
                                  <th>24h Vol.</th>
                                  <th>Vol. %</th>
                                  <th>Confidence</th>
                                  <th>Updated</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>1</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>2</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>
                                    <p className="paratbl">BTC/FDUSD</p>
                                  </td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>3</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\crypto.com.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Crypto.com<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>4</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\coinbase.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Coinbase<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>1hr ago</td>
                                </tr>
                                <tr>
                                  <td>5</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\huboi.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Huobi<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mobileview_coinmarkite ">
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
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="1">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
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
              )}
              {subTab === "futures" && (
                <div className="tab-pane active">
                  <div className="desktop_view">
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
                                  <th>#</th>
                                  <th>Exchange </th>
                                  <th>Pair </th>
                                  <th>Price</th>
                                  <th>+2 Depth</th>
                                  <th>12 Depth</th>
                                  <th>24h Vol.</th>
                                  <th>Vol. %</th>
                                  <th>Confidence</th>
                                  <th>Updated</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>1</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>2</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>
                                    <p className="paratbl">BTC/FDUSD</p>
                                  </td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>3</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\coindetail\crypto.com.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Crypto.com<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                                <tr>
                                  <td>4</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\coinbase.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Coinbase<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>1hr ago</td>
                                </tr>
                                <tr>
                                  <td>5</td>
                                  <td>
                                    <div className="parenttbl">
                                      <div className="tokensvg">
                                        <img
                                          className="img_token_table"
                                          src="\assets\exchangesimg\huboi.svg"
                                          alt=""
                                        />
                                      </div>
                                      <p className="paratbl">
                                        Huobi<span>CEX</span>
                                      </p>
                                    </div>
                                  </td>
                                  <td>BTC/USDT</td>
                                  <td>$115,303.57</td>

                                  <td>$8,687,453</td>
                                  <td>$10,410,192</td>
                                  <td>$2,080,131,752</td>
                                  <td>4.6%</td>
                                  <td>
                                    <span className="span_tag">High</span>
                                  </td>
                                  <td>Recently</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mobileview_coinmarkite ">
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
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        </div>
                      </div>
                      <div className="parentacc">
                        <div className="mainacc">
                          <Accordion defaultActiveKey="1">
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="parent">
                                  <div className="first">
                                    <h5 className="hash_text">#</h5>
                                    <h6 className="count_hash">1</h6>
                                  </div>
                                  <div className="second">
                                    <h5 className="hash_text">Exchange</h5>
                                    <div className="parenttextacc">
                                      <div className="token_img_prnt">
                                        <img
                                          src="\assets\coindetail\binance.svg"
                                          alt=""
                                          className="token_img"
                                        />
                                      </div>
                                      <p className="text">
                                        Binance<span>CEX</span>
                                      </p>
                                    </div>
                                  </div>
                                  <div className="third">
                                    <h5 className="hash_text">Pair</h5>
                                    <p className="text">BTC/USDT</p>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <div className="contentwrapper">
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Price</h6>
                                      <h5 className="text_acc_markite_coin">
                                        0.90%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>+2 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $8,687,453{" "}
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>12 Depth</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $10,410,192
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>24h Vol.</h6>
                                      <h5 className="text_acc_markite_coin">
                                        $2,080,131,752
                                      </h5>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6> Vol. %</h6>
                                      <h5 className="text_acc_markite_coin">
                                        4.6%
                                      </h5>
                                    </div>
                                    <div className="left">
                                      <h6>Confidence</h6>
                                      <span className="tag_high">High</span>
                                    </div>
                                  </div>
                                  <div className="parentwrapper">
                                    <div className="left">
                                      <h6>Updated </h6>
                                      <h5 className="text_acc_markite_coin">
                                        Recently
                                      </h5>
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
              )}
            </div>
          </div>
          {/* Tab Content */}
        </div>
      </section>
    </>
  );
};

export default Coinmarkit;
