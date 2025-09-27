import React, { useState } from "react";
import Offcanvas from "react-bootstrap/Offcanvas";

const NotificationOffcanvas = ({ showNoti, setShowNoti }) => {
  const [tabs, setTabs] = useState("crypto");

  const tabsRender = () => {
    if (tabs === "crypto") {
      return (
        <>
          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Ethereum (ETH) <span className="grey">is up</span> +2.43%{" "}
                <span className="grey">to</span> $4,197.24
              </h4>
              <p>7 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Bitcoin (BTC) <span className="grey">is up</span> +1.12%{" "}
                <span className="grey">to</span> $113,814.52
              </h4>
              <p>8 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Litecoin (LTC) <span className="grey">is down</span> -0.56%{" "}
                <span className="grey">to</span> $175.20
              </h4>
              <p>10 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Ripple (XRP) <span className="grey">is up</span> +3.76%{" "}
                <span className="grey">to</span> $0.97
              </h4>
              <p>12 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Cardano (ADA) <span className="grey">is steady at</span> $1.50
              </h4>
              <p>08/20/2025 20:38</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Solana (SOL) <span className="grey">is up</span> +5.21%{" "}
                <span className="grey">to</span> $215.34
              </h4>
              <p>08/19/2025 21:20</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\crypto\sui.svg" alt="" />
            </div>
            <div className="desc">
              <h4 className="limit">
                Polkadot (DOT) <span className="grey">is down</span> -1.45%{" "}
                <span className="grey">to</span> $25.70
              </h4>
              <p>08/20/2025 04:26</p>
            </div>
          </div>
        </>
      );
    }

    if (tabs === "wallet") {
      return (
        <>
          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                542.52 ETH ($2,387,066.99){" "}
                <span className="grey">transfer from</span> 0xa3q…5r2{" "}
                <span className="grey">to</span> 0xbb6…xe4
              </h4>
              <p>2025-09-01 15:53:00</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                521,421 XRP ($1,441,702.99){" "}
                <span className="grey">transfer from</span> 0xbb6…xe4{" "}
                <span className="grey">to</span> 0xa3t…5f6
              </h4>
              <p>2025-09-01 15:53:00</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                1.2 BTC ($32,000.00) <span className="grey">transfer from</span>{" "}
                0xa3t…5f6 <span className="grey">to</span> 0xc2b…9e7
              </h4>
              <p>2025-09-01 16:00:00</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                10,000 USDT ($10,000.00){" "}
                <span className="grey">transfer from</span> 0xc2b…9e7{" "}
                <span className="grey">to</span> 0xd4e…3f1
              </h4>
              <p>2025-09-01 16:05:00</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                150 LTC ($15,000.00) <span className="grey">transfer from</span>{" "}
                0xd4e…3f1 <span className="grey">to</span> 0xa3q…5r2
              </h4>
              <p>2025-09-01 16:10:00</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\portfolio\valuteimg.svg" alt="" />
            </div>
            <div className="desc wallet_desc">
              <h4>
                200,000 BNB ($50,000,000.00){" "}
                <span className="grey">transfer from</span> 0xb1a…4h8{" "}
                <span className="grey">to</span> 0xc2b…9e7
              </h4>
              <p>2025-09-01 16:15:00</p>
            </div>
          </div>
        </>
      );
    }

    if (tabs === "community") {
      return (
        <>
          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>4enugcoin started to follow you</h4>
              <p>7 hours ago</p>
            </div>
            <button className="follow__btn">Follow</button>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>JoJoCrypto started to follow you</h4>
              <p>7 hours ago</p>
            </div>
            <button className="follow__btn">Follow</button>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>CryptoQueen mentioned you in an article.</h4>
              <p>5 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>CryptoQueen has featured you in an article.</h4>
              <p>5 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>CryptoKing cited your insights in their latest report.</h4>
              <p>3 hours ago</p>
            </div>
          </div>

          <div className="container">
            <div className="imgprofile">
              <img src="\assets\valuteanalysis\anonymous_svg.svg" alt="" />
            </div>
            <div className="desc">
              <h4>BlockchainGuru shared your work on their platform.</h4>
              <p>2 hours ago</p>
            </div>
          </div>
        </>
      );
    }

    return null;
  };
  return (
    <div className="notification">
      <Offcanvas
        className="notioffcanvas"
        placement="end"
        show={showNoti}
        onHide={() => setShowNoti(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            Notifications{" "}
            <svg
              className="svg_close"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              onClick={() => setShowNoti(false)}
            >
              <path
                d="M12.75 9H2.25"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.25 13.5L12.75 9L8.25 4.5"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15.75 3.75V14.25"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="tabs">
            <span
              className={`${tabs === "crypto" ? "active" : ""}`}
              onClick={() => setTabs("crypto")}
            >
              Crypto Alerts
            </span>
            <span
              className={`${tabs === "wallet" ? "active" : ""}`}
              onClick={() => setTabs("wallet")}
            >
              Wallet Alerts
            </span>
            <span
              className={`${tabs === "community" ? "active" : ""}`}
              onClick={() => setTabs("community")}
            >
              Community
            </span>
          </div>
          {tabsRender()}
          <button className="noti__settings">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="21"
              height="20"
              viewBox="0 0 21 20"
              fill="none"
            >
              <path
                d="M8.55991 3.44663C8.60582 2.96358 8.83019 2.515 9.18916 2.18853C9.54813 1.86206 10.0159 1.68115 10.5012 1.68115C10.9864 1.68115 11.4542 1.86206 11.8132 2.18853C12.1721 2.515 12.3965 2.96358 12.4424 3.44663C12.47 3.75868 12.5724 4.05948 12.7409 4.32358C12.9093 4.58768 13.139 4.8073 13.4103 4.96386C13.6816 5.12042 13.9867 5.2093 14.2997 5.22298C14.6126 5.23666 14.9243 5.17474 15.2082 5.04246C15.6492 4.84228 16.1488 4.81331 16.6099 4.9612C17.071 5.10909 17.4606 5.42326 17.7028 5.84255C17.9451 6.26185 18.0226 6.75627 17.9204 7.22961C17.8182 7.70294 17.5436 8.12131 17.1499 8.4033C16.8936 8.58317 16.6843 8.82214 16.5398 9.09998C16.3954 9.37783 16.3199 9.68639 16.3199 9.99955C16.3199 10.3127 16.3954 10.6213 16.5398 10.8991C16.6843 11.177 16.8936 11.4159 17.1499 11.5958C17.5436 11.8778 17.8182 12.2962 17.9204 12.7695C18.0226 13.2428 17.9451 13.7372 17.7028 14.1565C17.4606 14.5758 17.071 14.89 16.6099 15.0379C16.1488 15.1858 15.6492 15.1568 15.2082 14.9566C14.9243 14.8244 14.6126 14.7624 14.2997 14.7761C13.9867 14.7898 13.6816 14.8787 13.4103 15.0352C13.139 15.1918 12.9093 15.4114 12.7409 15.6755C12.5724 15.9396 12.47 16.2404 12.4424 16.5525C12.3965 17.0355 12.1721 17.4841 11.8132 17.8106C11.4542 18.137 10.9864 18.3179 10.5012 18.3179C10.0159 18.3179 9.54813 18.137 9.18916 17.8106C8.83019 17.4841 8.60582 17.0355 8.55991 16.5525C8.53236 16.2403 8.42999 15.9394 8.26146 15.6752C8.09294 15.411 7.86322 15.1913 7.59177 15.0347C7.32032 14.8782 7.01513 14.7893 6.70206 14.7757C6.38898 14.7621 6.07724 14.8242 5.79324 14.9566C5.35232 15.1568 4.85268 15.1858 4.39158 15.0379C3.93047 14.89 3.54089 14.5758 3.29864 14.1565C3.0564 13.7372 2.97884 13.2428 3.08104 12.7695C3.18325 12.2962 3.45791 11.8778 3.85158 11.5958C4.10793 11.4159 4.31718 11.177 4.46165 10.8991C4.60611 10.6213 4.68154 10.3127 4.68154 9.99955C4.68154 9.68639 4.60611 9.37783 4.46165 9.09998C4.31718 8.82214 4.10793 8.58317 3.85158 8.4033C3.45846 8.12117 3.18428 7.70296 3.08233 7.22995C2.98037 6.75694 3.05792 6.26291 3.2999 5.84389C3.54188 5.42487 3.931 5.11078 4.39165 4.96266C4.8523 4.81455 5.35156 4.84299 5.79241 5.04246C6.07637 5.17474 6.38803 5.23666 6.70099 5.22298C7.01396 5.2093 7.31902 5.12042 7.59036 4.96386C7.86169 4.8073 8.09132 4.58768 8.2598 4.32358C8.42827 4.05948 8.53064 3.75868 8.55824 3.44663"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10.5 12.5C11.8807 12.5 13 11.3807 13 10C13 8.61929 11.8807 7.5 10.5 7.5C9.11929 7.5 8 8.61929 8 10C8 11.3807 9.11929 12.5 10.5 12.5Z"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
            Notification Settings
          </button>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default NotificationOffcanvas;
