import React, { useState } from "react";

const AllArticles = () => {
  const [tabs, setTabs] = useState("foryou");

  const articles = [
    {
      author: "r.g.rhodes",
      handle: "@jojo_crypto_web3",
      icon: "/assets/profiles/rhodes.svg", // profile image
      following: false,
      img: "/assets/landingassets/starknet.svg", // article thumbnail
      locked: false,
      name: "Ethereum’s Short-Term Pain Could Spark its Biggest Rally Yet",
      desc: "Ethereum (ETH) saw a modest 1.2% gain on Thursday to trade at $4,250 after falling sharply this week as investors closely watch macroeconomic indicators. New data suggest that the short-term...",
      time: "8 Min Ago",
      views: "213K",
      shares: "25",
      likes: "14K",
      crypto: [
        { name: "ETH", icon: "/assets/crypto/eth.svg" },
        { name: "ADA", icon: "/assets/crypto/ada.svg" },
        { name: "XRP", icon: "/assets/crypto/xrp.svg" },
      ],
    },
    {
      author: "b.b.lawlor",
      handle: "@LokoRoad",
      icon: "/assets/profiles/lawlor.svg",
      following: true,
      img: "/assets/landingassets/starknet.svg",
      locked: false,
      name: "TRON Leads Altcoin BTC Pairs With Steady Strength, But Ethereum Stays Neutral",
      desc: "TRON gained 2.66% against Bitcoin pairs, surpassing Ethereum’s flat 0.02% and Solana’s 0.85%. XRP declined by -2.28%, marking the weakest performance among major altcoins in BTC pairs Long-te...",
      time: "8 Min Ago",
      views: "213K",
      shares: "25",
      likes: "14K",
      crypto: [
        { name: "BTC", icon: "/assets/crypto/btc.svg" },
        { name: "SOL", icon: "/assets/crypto/solana.svg" },
        { name: "BNB", icon: "/assets/crypto/bnb.svg" },
        { name: "TRX", icon: "/assets/crypto/trx.svg" },
      ],
    },
    {
      author: "dennis416",
      handle: "@CryptoAndy_",
      icon: "/assets/profiles/dennis.svg",
      following: false,
      img: "/assets/landingassets/starknet.svg",
      locked: true,
      name: "Asian Wealthy Families Increase Cryptocurrency Investments",
      desc: "Key Points: Asian families increase cryptocurrency exposure driven by regulatory changes. High-net-worth individuals target 5% portfolio allocation. Demand for crypto funds surges amid instit",
      time: "8 Min Ago",
      views: "213K",
      shares: "25",
      likes: "14K",
      crypto: [
        { name: "DOGE", icon: "/assets/crypto/doge.svg" },
        { name: "XLM", icon: "/assets/crypto/xlm.svg" },
        { name: "SUI", icon: "/assets/crypto/sui.svg" },
      ],
    },
    {
      author: "Bradley Lawlor",
      handle: "@jojo_crypto_web3",
      icon: "/assets/profiles/dennis.svg",
      following: false,
      img: "/assets/landingassets/starknet.svg",
      locked: false,
      name: "UK sanctions Kyrgyz banks, $9.3B crypto network tied to Russia",
      desc: "The United Kingdom has imposed sanctions on Kyrgyzstan’s financial sector and crypto networks allegedly used by Russia to bypass Western restrictions, targeting an alleged $9.3 billion rouble",
      time: "8 Min Ago",
      views: "213K",
      shares: "25",
      likes: "14K",
      crypto: [
        { name: "SOL", icon: "/assets/crypto/solana.svg" },
        { name: "ETH", icon: "/assets/crypto/eth.svg" },
        { name: "BNB", icon: "/assets/crypto/bnb.svg" },
        { name: "XRP", icon: "/assets/crypto/xrp.svg" },
      ],
    },
  ];

  return (
    <>
      <div className="articles__main">
        <div className="articles__top">
          <h3>Articles</h3>

          <div className="tabs">
            <p
              onClick={() => setTabs("foryou")}
              className={`tab ${tabs === "foryou" ? "active-new" : ""}`}
            >
              For You
            </p>
            <p
              onClick={() => setTabs("following")}
              className={`tab ${tabs === "following" ? "active-new" : ""}`}
            >
              Following
            </p>
            <p
              onClick={() => setTabs("latestarticles")}
              className={`tab ${tabs === "latestarticles" ? "active-new" : ""}`}
            >
              Latest Articles
            </p>
            <p
              onClick={() => setTabs("topwriters")}
              className={`tab hidden ${
                tabs === "topwriters" ? "active-new" : ""
              }`}
            >
              TopWriters
            </p>
          </div>
        </div>

        <div className="articles articles_nobtn">
          {tabs === "foryou" ? (
            <>
              {articles.map((article, index) => (
                <div className="article" key={index}>
                  <div className="profile">
                    <div className="profile__left">
                      <div className="profile_img_prnt ">
                        <img className="profileimg" src={article.icon} alt="" />
                      </div>
                      <div>
                        <div className="name">
                          <h6> {article.author}</h6>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <g clip-path="url(#clip0_624_19102)">
                              <path
                                d="M1.11622 3.96947C1.02867 3.57495 1.04211 3.16471 1.1553 2.77677C1.26849 2.38884 1.47776 2.03577 1.7637 1.75031C2.04964 1.46485 2.40301 1.25624 2.79103 1.14382C3.17905 1.0314 3.58916 1.01882 3.98334 1.10722C4.20029 0.767776 4.49918 0.488426 4.85244 0.294926C5.2057 0.101425 5.60197 0 6.00471 0C6.40746 0 6.80373 0.101425 7.15699 0.294926C7.51025 0.488426 7.80913 0.767776 8.02609 1.10722C8.42087 1.01843 8.83169 1.03096 9.22033 1.14366C9.60896 1.25635 9.9628 1.46554 10.2489 1.75177C10.535 2.038 10.7441 2.39198 10.8568 2.78077C10.9694 3.16956 10.982 3.58054 10.8932 3.97547C11.2325 4.19252 11.5118 4.49152 11.7052 4.84492C11.8986 5.19832 12 5.59474 12 5.99765C12 6.40055 11.8986 6.79698 11.7052 7.15038C11.5118 7.50378 11.2325 7.80278 10.8932 8.01982C10.9816 8.41416 10.969 8.82443 10.8566 9.2126C10.7443 9.60077 10.5357 9.95428 10.2504 10.2403C9.96503 10.5264 9.6121 10.7357 9.22432 10.849C8.83654 10.9622 8.42645 10.9757 8.03209 10.8881C7.81542 11.2288 7.5163 11.5094 7.16243 11.7037C6.80857 11.8981 6.41141 12 6.00771 12C5.60402 12 5.20686 11.8981 4.85299 11.7037C4.49913 11.5094 4.20001 11.2288 3.98334 10.8881C3.58916 10.9765 3.17905 10.9639 2.79103 10.8515C2.40301 10.7391 2.04964 10.5304 1.7637 10.245C1.47776 9.95952 1.26849 9.60646 1.1553 9.21852C1.04211 8.83059 1.02867 8.42034 1.11622 8.02582C0.774297 7.80935 0.492658 7.50988 0.297499 7.15528C0.102339 6.80067 0 6.40245 0 5.99765C0 5.59285 0.102339 5.19462 0.297499 4.84002C0.492658 4.48541 0.774297 4.18595 1.11622 3.96947Z"
                                fill="#0070C5"
                              />
                              <path
                                d="M3.42871 5.99993L5.143 7.71422L8.57157 4.28564"
                                stroke="white"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_624_19102">
                                <rect width="12" height="12" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <p className="handle">{article.handle}</p>
                      </div>
                    </div>
                    {article.following ? (
                      <button className="following">Following</button>
                    ) : (
                      <button className="follow follow-blue">Follow</button>
                    )}
                  </div>
                  <a href="/specificarticle">
                    <div className="article__info">
                      <div className="img__prnt">
                        <img className="userimg" src={article.img} alt="" />
                        <span
                          className={`locked ${article.locked ? "" : "d-none"}`}
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <path
                              d="M11.0833 6.41675H2.91667C2.27233 6.41675 1.75 6.93908 1.75 7.58341V11.6667C1.75 12.3111 2.27233 12.8334 2.91667 12.8334H11.0833C11.7277 12.8334 12.25 12.3111 12.25 11.6667V7.58341C12.25 6.93908 11.7277 6.41675 11.0833 6.41675Z"
                              stroke="white"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M4.0835 6.41675V4.08341C4.0835 3.30987 4.39079 2.568 4.93777 2.02102C5.48475 1.47404 6.22661 1.16675 7.00016 1.16675C7.77371 1.16675 8.51558 1.47404 9.06256 2.02102C9.60954 2.568 9.91683 3.30987 9.91683 4.08341V6.41675"
                              stroke="white"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                          Locked
                        </span>
                      </div>
                      <div className="article__desc">
                        <h5>{article.name}</h5>
                        <p className="article__para">{article.desc}</p>
                      </div>
                    </div>
                  </a>
                  <div className="article__socials">
                    <div className="socials__left">
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <g clip-path="url(#clip0_624_19118)">
                            <path
                              d="M7.5 3.75V7.5L10 8.75"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M7.5 13.75C10.9518 13.75 13.75 10.9518 13.75 7.5C13.75 4.04822 10.9518 1.25 7.5 1.25C4.04822 1.25 1.25 4.04822 1.25 7.5C1.25 10.9518 4.04822 13.75 7.5 13.75Z"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_624_19118">
                              <rect width="15" height="15" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                        {article.time}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.28858 7.7176C1.23649 7.57728 1.23649 7.42292 1.28858 7.2826C1.79589 6.05251 2.65702 5.00075 3.76281 4.26066C4.86859 3.52058 6.16923 3.12549 7.49983 3.12549C8.83043 3.12549 10.1311 3.52058 11.2368 4.26066C12.3426 5.00075 13.2038 6.05251 13.7111 7.2826C13.7632 7.42292 13.7632 7.57728 13.7111 7.7176C13.2038 8.94769 12.3426 9.99945 11.2368 10.7395C10.1311 11.4796 8.83043 11.8747 7.49983 11.8747C6.16923 11.8747 4.86859 11.4796 3.76281 10.7395C2.65702 9.99945 1.79589 8.94769 1.28858 7.7176Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7.5 9.375C8.53553 9.375 9.375 8.53553 9.375 7.5C9.375 6.46447 8.53553 5.625 7.5 5.625C6.46447 5.625 5.625 6.46447 5.625 7.5C5.625 8.53553 6.46447 9.375 7.5 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.views}
                      </span>
                      <span className="social">
                        <svg
                          className="hover_hover"
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M11.25 5C12.2855 5 13.125 4.16053 13.125 3.125C13.125 2.08947 12.2855 1.25 11.25 1.25C10.2145 1.25 9.375 2.08947 9.375 3.125C9.375 4.16053 10.2145 5 11.25 5Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M3.75 9.375C4.78553 9.375 5.625 8.53553 5.625 7.5C5.625 6.46447 4.78553 5.625 3.75 5.625C2.71447 5.625 1.875 6.46447 1.875 7.5C1.875 8.53553 2.71447 9.375 3.75 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M11.25 13.75C12.2855 13.75 13.125 12.9105 13.125 11.875C13.125 10.8395 12.2855 10 11.25 10C10.2145 10 9.375 10.8395 9.375 11.875C9.375 12.9105 10.2145 13.75 11.25 13.75Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M5.36865 8.44385L9.6374 10.9313"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M9.63115 4.06885L5.36865 6.55635"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.shares}
                      </span>
                      <span className="social">
                        <svg
                          className="hover_hover"
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.25 5.93759C1.25001 5.24209 1.461 4.56295 1.85508 3.98988C2.24917 3.4168 2.80782 2.97675 3.45726 2.72784C4.10669 2.47892 4.81635 2.43286 5.49251 2.59574C6.16867 2.75861 6.77952 3.12276 7.24437 3.64009C7.27712 3.67509 7.3167 3.703 7.36067 3.72209C7.40464 3.74117 7.45207 3.75101 7.5 3.75101C7.54793 3.75101 7.59536 3.74117 7.63933 3.72209C7.6833 3.703 7.72288 3.67509 7.75563 3.64009C8.21902 3.1194 8.83001 2.75219 9.50727 2.58734C10.1845 2.42248 10.8959 2.4678 11.5468 2.71726C12.1977 2.96672 12.7571 3.40849 13.1507 3.98377C13.5443 4.55906 13.7533 5.24056 13.75 5.93759C13.75 7.36884 12.8125 8.43759 11.875 9.37509L8.4425 12.6957C8.32604 12.8295 8.18246 12.9369 8.02128 13.0109C7.8601 13.0849 7.68503 13.1237 7.50768 13.1249C7.33034 13.126 7.15478 13.0894 6.99268 13.0174C6.83058 12.9455 6.68564 12.8399 6.5675 12.7076L3.125 9.37509C2.1875 8.43759 1.25 7.37509 1.25 5.93759Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.likes}
                      </span>
                    </div>
                    <div className="socials__right">
                      {article.crypto.map((crypto, index) => (
                        <>
                          <span className="crypto__spam" key={index}>
                            <div className="token_img_prnt_artical ">
                              <img
                                className="token_img_chld_artical"
                                src={crypto.icon}
                                alt=""
                              />
                            </div>
                            {crypto.name}
                          </span>
                        </>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            ""
          )}
          {tabs === "following" ? (
            <>
              {articles.map((article, index) => (
                <div className="article" key={index}>
                  <div className="profile">
                    <div className="profile__left">
                      <img src={article.icon} alt="" />
                      <div>
                        <div className="name">
                          <h6> {article.author}</h6>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <g clip-path="url(#clip0_624_19102)">
                              <path
                                d="M1.11622 3.96947C1.02867 3.57495 1.04211 3.16471 1.1553 2.77677C1.26849 2.38884 1.47776 2.03577 1.7637 1.75031C2.04964 1.46485 2.40301 1.25624 2.79103 1.14382C3.17905 1.0314 3.58916 1.01882 3.98334 1.10722C4.20029 0.767776 4.49918 0.488426 4.85244 0.294926C5.2057 0.101425 5.60197 0 6.00471 0C6.40746 0 6.80373 0.101425 7.15699 0.294926C7.51025 0.488426 7.80913 0.767776 8.02609 1.10722C8.42087 1.01843 8.83169 1.03096 9.22033 1.14366C9.60896 1.25635 9.9628 1.46554 10.2489 1.75177C10.535 2.038 10.7441 2.39198 10.8568 2.78077C10.9694 3.16956 10.982 3.58054 10.8932 3.97547C11.2325 4.19252 11.5118 4.49152 11.7052 4.84492C11.8986 5.19832 12 5.59474 12 5.99765C12 6.40055 11.8986 6.79698 11.7052 7.15038C11.5118 7.50378 11.2325 7.80278 10.8932 8.01982C10.9816 8.41416 10.969 8.82443 10.8566 9.2126C10.7443 9.60077 10.5357 9.95428 10.2504 10.2403C9.96503 10.5264 9.6121 10.7357 9.22432 10.849C8.83654 10.9622 8.42645 10.9757 8.03209 10.8881C7.81542 11.2288 7.5163 11.5094 7.16243 11.7037C6.80857 11.8981 6.41141 12 6.00771 12C5.60402 12 5.20686 11.8981 4.85299 11.7037C4.49913 11.5094 4.20001 11.2288 3.98334 10.8881C3.58916 10.9765 3.17905 10.9639 2.79103 10.8515C2.40301 10.7391 2.04964 10.5304 1.7637 10.245C1.47776 9.95952 1.26849 9.60646 1.1553 9.21852C1.04211 8.83059 1.02867 8.42034 1.11622 8.02582C0.774297 7.80935 0.492658 7.50988 0.297499 7.15528C0.102339 6.80067 0 6.40245 0 5.99765C0 5.59285 0.102339 5.19462 0.297499 4.84002C0.492658 4.48541 0.774297 4.18595 1.11622 3.96947Z"
                                fill="#0070C5"
                              />
                              <path
                                d="M3.42871 5.99993L5.143 7.71422L8.57157 4.28564"
                                stroke="white"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_624_19102">
                                <rect width="12" height="12" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <p className="handle">{article.handle}</p>
                      </div>
                    </div>
                    {article.following ? (
                      <button className="following">Following</button>
                    ) : (
                      <button className="follow follow-blue">Follow</button>
                    )}
                  </div>
                  <div className="article__info">
                    <div className="img__prnt">
                      <img src={article.img} alt="" />
                      <span
                        className={`locked ${article.locked ? "" : "d-none"}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M11.0833 6.41675H2.91667C2.27233 6.41675 1.75 6.93908 1.75 7.58341V11.6667C1.75 12.3111 2.27233 12.8334 2.91667 12.8334H11.0833C11.7277 12.8334 12.25 12.3111 12.25 11.6667V7.58341C12.25 6.93908 11.7277 6.41675 11.0833 6.41675Z"
                            stroke="white"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M4.0835 6.41675V4.08341C4.0835 3.30987 4.39079 2.568 4.93777 2.02102C5.48475 1.47404 6.22661 1.16675 7.00016 1.16675C7.77371 1.16675 8.51558 1.47404 9.06256 2.02102C9.60954 2.568 9.91683 3.30987 9.91683 4.08341V6.41675"
                            stroke="white"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Locked
                      </span>
                    </div>
                    <div className="article__desc">
                      <h5>{article.name}</h5>
                      <p className="article__para">{article.desc}</p>
                    </div>
                  </div>
                  <div className="article__socials">
                    <div className="socials__left">
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <g clip-path="url(#clip0_624_19118)">
                            <path
                              d="M7.5 3.75V7.5L10 8.75"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M7.5 13.75C10.9518 13.75 13.75 10.9518 13.75 7.5C13.75 4.04822 10.9518 1.25 7.5 1.25C4.04822 1.25 1.25 4.04822 1.25 7.5C1.25 10.9518 4.04822 13.75 7.5 13.75Z"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_624_19118">
                              <rect width="15" height="15" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                        {article.time}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.28858 7.7176C1.23649 7.57728 1.23649 7.42292 1.28858 7.2826C1.79589 6.05251 2.65702 5.00075 3.76281 4.26066C4.86859 3.52058 6.16923 3.12549 7.49983 3.12549C8.83043 3.12549 10.1311 3.52058 11.2368 4.26066C12.3426 5.00075 13.2038 6.05251 13.7111 7.2826C13.7632 7.42292 13.7632 7.57728 13.7111 7.7176C13.2038 8.94769 12.3426 9.99945 11.2368 10.7395C10.1311 11.4796 8.83043 11.8747 7.49983 11.8747C6.16923 11.8747 4.86859 11.4796 3.76281 10.7395C2.65702 9.99945 1.79589 8.94769 1.28858 7.7176Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7.5 9.375C8.53553 9.375 9.375 8.53553 9.375 7.5C9.375 6.46447 8.53553 5.625 7.5 5.625C6.46447 5.625 5.625 6.46447 5.625 7.5C5.625 8.53553 6.46447 9.375 7.5 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.views}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M11.25 5C12.2855 5 13.125 4.16053 13.125 3.125C13.125 2.08947 12.2855 1.25 11.25 1.25C10.2145 1.25 9.375 2.08947 9.375 3.125C9.375 4.16053 10.2145 5 11.25 5Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M3.75 9.375C4.78553 9.375 5.625 8.53553 5.625 7.5C5.625 6.46447 4.78553 5.625 3.75 5.625C2.71447 5.625 1.875 6.46447 1.875 7.5C1.875 8.53553 2.71447 9.375 3.75 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M11.25 13.75C12.2855 13.75 13.125 12.9105 13.125 11.875C13.125 10.8395 12.2855 10 11.25 10C10.2145 10 9.375 10.8395 9.375 11.875C9.375 12.9105 10.2145 13.75 11.25 13.75Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M5.36865 8.44385L9.6374 10.9313"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M9.63115 4.06885L5.36865 6.55635"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.shares}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.25 5.93759C1.25001 5.24209 1.461 4.56295 1.85508 3.98988C2.24917 3.4168 2.80782 2.97675 3.45726 2.72784C4.10669 2.47892 4.81635 2.43286 5.49251 2.59574C6.16867 2.75861 6.77952 3.12276 7.24437 3.64009C7.27712 3.67509 7.3167 3.703 7.36067 3.72209C7.40464 3.74117 7.45207 3.75101 7.5 3.75101C7.54793 3.75101 7.59536 3.74117 7.63933 3.72209C7.6833 3.703 7.72288 3.67509 7.75563 3.64009C8.21902 3.1194 8.83001 2.75219 9.50727 2.58734C10.1845 2.42248 10.8959 2.4678 11.5468 2.71726C12.1977 2.96672 12.7571 3.40849 13.1507 3.98377C13.5443 4.55906 13.7533 5.24056 13.75 5.93759C13.75 7.36884 12.8125 8.43759 11.875 9.37509L8.4425 12.6957C8.32604 12.8295 8.18246 12.9369 8.02128 13.0109C7.8601 13.0849 7.68503 13.1237 7.50768 13.1249C7.33034 13.126 7.15478 13.0894 6.99268 13.0174C6.83058 12.9455 6.68564 12.8399 6.5675 12.7076L3.125 9.37509C2.1875 8.43759 1.25 7.37509 1.25 5.93759Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.likes}
                      </span>
                    </div>
                    <div className="socials__right">
                      {article.crypto.map((crypto, index) => (
                        <>
                          <span className="crypto__spam" key={index}>
                            <img src={crypto.icon} alt="" />
                            {crypto.name}
                          </span>
                        </>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            ""
          )}
          {tabs === "latestarticles" ? (
            <>
              {articles.map((article, index) => (
                <div className="article" key={index}>
                  <div className="profile">
                    <div className="profile__left">
                      <img src={article.icon} alt="" />
                      <div>
                        <div className="name">
                          <h6> {article.author}</h6>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="12"
                            viewBox="0 0 12 12"
                            fill="none"
                          >
                            <g clip-path="url(#clip0_624_19102)">
                              <path
                                d="M1.11622 3.96947C1.02867 3.57495 1.04211 3.16471 1.1553 2.77677C1.26849 2.38884 1.47776 2.03577 1.7637 1.75031C2.04964 1.46485 2.40301 1.25624 2.79103 1.14382C3.17905 1.0314 3.58916 1.01882 3.98334 1.10722C4.20029 0.767776 4.49918 0.488426 4.85244 0.294926C5.2057 0.101425 5.60197 0 6.00471 0C6.40746 0 6.80373 0.101425 7.15699 0.294926C7.51025 0.488426 7.80913 0.767776 8.02609 1.10722C8.42087 1.01843 8.83169 1.03096 9.22033 1.14366C9.60896 1.25635 9.9628 1.46554 10.2489 1.75177C10.535 2.038 10.7441 2.39198 10.8568 2.78077C10.9694 3.16956 10.982 3.58054 10.8932 3.97547C11.2325 4.19252 11.5118 4.49152 11.7052 4.84492C11.8986 5.19832 12 5.59474 12 5.99765C12 6.40055 11.8986 6.79698 11.7052 7.15038C11.5118 7.50378 11.2325 7.80278 10.8932 8.01982C10.9816 8.41416 10.969 8.82443 10.8566 9.2126C10.7443 9.60077 10.5357 9.95428 10.2504 10.2403C9.96503 10.5264 9.6121 10.7357 9.22432 10.849C8.83654 10.9622 8.42645 10.9757 8.03209 10.8881C7.81542 11.2288 7.5163 11.5094 7.16243 11.7037C6.80857 11.8981 6.41141 12 6.00771 12C5.60402 12 5.20686 11.8981 4.85299 11.7037C4.49913 11.5094 4.20001 11.2288 3.98334 10.8881C3.58916 10.9765 3.17905 10.9639 2.79103 10.8515C2.40301 10.7391 2.04964 10.5304 1.7637 10.245C1.47776 9.95952 1.26849 9.60646 1.1553 9.21852C1.04211 8.83059 1.02867 8.42034 1.11622 8.02582C0.774297 7.80935 0.492658 7.50988 0.297499 7.15528C0.102339 6.80067 0 6.40245 0 5.99765C0 5.59285 0.102339 5.19462 0.297499 4.84002C0.492658 4.48541 0.774297 4.18595 1.11622 3.96947Z"
                                fill="#0070C5"
                              />
                              <path
                                d="M3.42871 5.99993L5.143 7.71422L8.57157 4.28564"
                                stroke="white"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_624_19102">
                                <rect width="12" height="12" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                        </div>
                        <p className="handle">{article.handle}</p>
                      </div>
                    </div>
                    {article.following ? (
                      <button className="following">Following</button>
                    ) : (
                      <button className="follow follow-blue">Follow</button>
                    )}
                  </div>
                  <div className="article__info">
                    <div className="img__prnt">
                      <img src={article.img} alt="" />
                      <span
                        className={`locked ${article.locked ? "" : "d-none"}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M11.0833 6.41675H2.91667C2.27233 6.41675 1.75 6.93908 1.75 7.58341V11.6667C1.75 12.3111 2.27233 12.8334 2.91667 12.8334H11.0833C11.7277 12.8334 12.25 12.3111 12.25 11.6667V7.58341C12.25 6.93908 11.7277 6.41675 11.0833 6.41675Z"
                            stroke="white"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M4.0835 6.41675V4.08341C4.0835 3.30987 4.39079 2.568 4.93777 2.02102C5.48475 1.47404 6.22661 1.16675 7.00016 1.16675C7.77371 1.16675 8.51558 1.47404 9.06256 2.02102C9.60954 2.568 9.91683 3.30987 9.91683 4.08341V6.41675"
                            stroke="white"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Locked
                      </span>
                    </div>
                    <div className="article__desc">
                      <h5>{article.name}</h5>
                      <p className="article__para">{article.desc}</p>
                    </div>
                  </div>
                  <div className="article__socials">
                    <div className="socials__left">
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <g clip-path="url(#clip0_624_19118)">
                            <path
                              d="M7.5 3.75V7.5L10 8.75"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M7.5 13.75C10.9518 13.75 13.75 10.9518 13.75 7.5C13.75 4.04822 10.9518 1.25 7.5 1.25C4.04822 1.25 1.25 4.04822 1.25 7.5C1.25 10.9518 4.04822 13.75 7.5 13.75Z"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_624_19118">
                              <rect width="15" height="15" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                        {article.time}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.28858 7.7176C1.23649 7.57728 1.23649 7.42292 1.28858 7.2826C1.79589 6.05251 2.65702 5.00075 3.76281 4.26066C4.86859 3.52058 6.16923 3.12549 7.49983 3.12549C8.83043 3.12549 10.1311 3.52058 11.2368 4.26066C12.3426 5.00075 13.2038 6.05251 13.7111 7.2826C13.7632 7.42292 13.7632 7.57728 13.7111 7.7176C13.2038 8.94769 12.3426 9.99945 11.2368 10.7395C10.1311 11.4796 8.83043 11.8747 7.49983 11.8747C6.16923 11.8747 4.86859 11.4796 3.76281 10.7395C2.65702 9.99945 1.79589 8.94769 1.28858 7.7176Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7.5 9.375C8.53553 9.375 9.375 8.53553 9.375 7.5C9.375 6.46447 8.53553 5.625 7.5 5.625C6.46447 5.625 5.625 6.46447 5.625 7.5C5.625 8.53553 6.46447 9.375 7.5 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.views}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M11.25 5C12.2855 5 13.125 4.16053 13.125 3.125C13.125 2.08947 12.2855 1.25 11.25 1.25C10.2145 1.25 9.375 2.08947 9.375 3.125C9.375 4.16053 10.2145 5 11.25 5Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M3.75 9.375C4.78553 9.375 5.625 8.53553 5.625 7.5C5.625 6.46447 4.78553 5.625 3.75 5.625C2.71447 5.625 1.875 6.46447 1.875 7.5C1.875 8.53553 2.71447 9.375 3.75 9.375Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M11.25 13.75C12.2855 13.75 13.125 12.9105 13.125 11.875C13.125 10.8395 12.2855 10 11.25 10C10.2145 10 9.375 10.8395 9.375 11.875C9.375 12.9105 10.2145 13.75 11.25 13.75Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M5.36865 8.44385L9.6374 10.9313"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M9.63115 4.06885L5.36865 6.55635"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.shares}
                      </span>
                      <span className="social">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M1.25 5.93759C1.25001 5.24209 1.461 4.56295 1.85508 3.98988C2.24917 3.4168 2.80782 2.97675 3.45726 2.72784C4.10669 2.47892 4.81635 2.43286 5.49251 2.59574C6.16867 2.75861 6.77952 3.12276 7.24437 3.64009C7.27712 3.67509 7.3167 3.703 7.36067 3.72209C7.40464 3.74117 7.45207 3.75101 7.5 3.75101C7.54793 3.75101 7.59536 3.74117 7.63933 3.72209C7.6833 3.703 7.72288 3.67509 7.75563 3.64009C8.21902 3.1194 8.83001 2.75219 9.50727 2.58734C10.1845 2.42248 10.8959 2.4678 11.5468 2.71726C12.1977 2.96672 12.7571 3.40849 13.1507 3.98377C13.5443 4.55906 13.7533 5.24056 13.75 5.93759C13.75 7.36884 12.8125 8.43759 11.875 9.37509L8.4425 12.6957C8.32604 12.8295 8.18246 12.9369 8.02128 13.0109C7.8601 13.0849 7.68503 13.1237 7.50768 13.1249C7.33034 13.126 7.15478 13.0894 6.99268 13.0174C6.83058 12.9455 6.68564 12.8399 6.5675 12.7076L3.125 9.37509C2.1875 8.43759 1.25 7.37509 1.25 5.93759Z"
                            stroke="#141519"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        {article.likes}
                      </span>
                    </div>
                    <div className="socials__right">
                      {article.crypto.map((crypto, index) => (
                        <>
                          <span className="crypto__spam" key={index}>
                            <img src={crypto.icon} alt="" />
                            {crypto.name}
                          </span>
                        </>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            ""
          )}
          {tabs === "topwriters" ? (
            <>
              <div className="topwriters">
                <div className="heading_container">
                  <h3 className="heading">Top Writers</h3>
                  <a href="/writers">
                    <span className="seeall">
                      See All
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <path
                          d="M4.5 9L7.5 6L4.5 3"
                          stroke="#141519"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\dennis.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Daniel Hamilton</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\lawlor.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Kimberly Mastrangelo</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\profile__img.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Iva Ryan</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\dennis.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Daniel Hamilton</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\lawlor.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Kimberly Mastrangelo</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\profile__img.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Iva Ryan</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\dennis.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Daniel Hamilton</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\lawlor.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Daniel Hamilton</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
                <div className="topwiter">
                  <div className="imgprofile">
                    <img src="\assets\profiles\profile__img.svg" alt="person" />
                  </div>
                  <p className="topwriter__name">Daniel Hamilton</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_584_61209)">
                      <path
                        d="M0.930181 3.30789C0.857225 2.97913 0.868427 2.63726 0.96275 2.31398C1.05707 1.9907 1.23146 1.69648 1.46975 1.45859C1.70804 1.22071 2.00251 1.04687 2.32586 0.953187C2.6492 0.859504 2.99096 0.849013 3.31945 0.922687C3.50025 0.639813 3.74932 0.407022 4.0437 0.245771C4.33808 0.0845209 4.66831 0 5.00393 0C5.33955 0 5.66978 0.0845209 5.96416 0.245771C6.25854 0.407022 6.50761 0.639813 6.68841 0.922687C7.01739 0.848693 7.35974 0.859136 7.6836 0.953047C8.00747 1.04696 8.30233 1.22128 8.54076 1.45981C8.7792 1.69834 8.95346 1.99332 9.04733 2.31731C9.1412 2.6413 9.15164 2.98378 9.07768 3.31289C9.36044 3.49376 9.59314 3.74293 9.75432 4.03743C9.91551 4.33193 10 4.66228 10 4.99804C10 5.3338 9.91551 5.66415 9.75432 5.95865C9.59314 6.25315 9.36044 6.50232 9.07768 6.68319C9.15132 7.0118 9.14083 7.35369 9.04719 7.67717C8.95354 8.00064 8.77977 8.29523 8.54198 8.53361C8.30419 8.77199 8.01009 8.94645 7.68693 9.04081C7.36378 9.13517 7.02205 9.14638 6.69341 9.07339C6.51285 9.35735 6.26358 9.59114 5.96869 9.75311C5.67381 9.91508 5.34284 10 5.00643 10C4.67002 10 4.33905 9.91508 4.04416 9.75311C3.74928 9.59114 3.50001 9.35735 3.31945 9.07339C2.99096 9.14707 2.6492 9.13658 2.32586 9.04289C2.00251 8.94921 1.70804 8.77537 1.46975 8.53749C1.23146 8.2996 1.05707 8.00538 0.96275 7.6821C0.868427 7.35882 0.857225 7.01695 0.930181 6.68819C0.645247 6.50779 0.410548 6.25824 0.247916 5.96273C0.0852828 5.66723 0 5.33537 0 4.99804C0 4.66071 0.0852828 4.32885 0.247916 4.03335C0.410548 3.73784 0.645247 3.48829 0.930181 3.30789Z"
                        fill="#0070C5"
                      />
                      <path
                        d="M2.85742 4.99998L4.28599 6.42855L7.14314 3.57141"
                        stroke="white"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_584_61209">
                        <rect width="10" height="10" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </div>
              </div>
            </>
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
};

export default AllArticles;
