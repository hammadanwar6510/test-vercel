import React from "react";

const SpecificArticle = () => {
  const articles = [
    {
      author: "r.g.rhodes",
      handle: "@jojo_crypto_web3",
      icon: "/assets/profiles/rhodes.svg", // profile image
      following: false,
      img: "/assets/landingassets/strobe.png", // article thumbnail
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
      img: "/assets/landingassets/strobe.png",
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
      img: "/assets/landingassets/strobe.png",
      locked: false,
      name: "UK sanctions Kyrgyz banks, $9.3B crypto network tied to Russia",
      desc: "The United Kingdom has imposed sanctions on Kyrgyzstan’s financial sector and crypto networks allegedly used by Russia to bypass Western restrictions, targeting an alleged $9.3 billion rouble...",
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
  ];
  return (
    <>
      <section className="specific_article">
        <div className="specific_container">
          <div className="specific_article__main">
            <div className="detail">
              <h1 className="heading_top">
                Ethereum’s Short-Term Pain Could Spark its Biggest Rally Yet
              </h1>
              <p className="specific_article__p">
                Ethereum (ETH) saw a modest 1.2% gain on Thursday to trade at
                $4,250 after falling sharply this week as investors closely
                watch macroeconomic indicators. New data suggest that the
                short-term
              </p>
            </div>
            <div className="bgimgprofile">
              <img src="\assets\landingassets\starknet.svg" alt="" />
            </div>
            <div className="author_info">
              <div className="author">
                <div className="author__left">
                  <div className="imgprofile">
                    <img src="\assets\profiles\dennis.svg" alt="person" />
                  </div>
                  <div className="name">
                    <div className="name__top">
                      <h6>Bradley Lawlor</h6>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        fill="none"
                      >
                        <g clip-path="url(#clip0_624_28715)">
                          <path
                            d="M1.11622 3.96947C1.02867 3.57495 1.04211 3.16471 1.1553 2.77677C1.26849 2.38884 1.47776 2.03577 1.7637 1.75031C2.04964 1.46485 2.40301 1.25624 2.79103 1.14382C3.17905 1.0314 3.58916 1.01882 3.98334 1.10722C4.20029 0.767776 4.49918 0.488426 4.85244 0.294926C5.2057 0.101425 5.60197 0 6.00471 0C6.40746 0 6.80373 0.101425 7.15699 0.294926C7.51025 0.488426 7.80913 0.767776 8.02609 1.10722C8.42087 1.01843 8.83169 1.03096 9.22033 1.14366C9.60896 1.25635 9.9628 1.46554 10.2489 1.75177C10.535 2.038 10.7441 2.39198 10.8568 2.78077C10.9694 3.16956 10.982 3.58054 10.8932 3.97547C11.2325 4.19252 11.5118 4.49152 11.7052 4.84492C11.8986 5.19832 12 5.59474 12 5.99765C12 6.40055 11.8986 6.79698 11.7052 7.15038C11.5118 7.50378 11.2325 7.80278 10.8932 8.01982C10.9816 8.41416 10.969 8.82443 10.8566 9.2126C10.7443 9.60077 10.5357 9.95428 10.2504 10.2403C9.96503 10.5264 9.6121 10.7357 9.22432 10.849C8.83654 10.9622 8.42645 10.9757 8.03209 10.8881C7.81542 11.2288 7.5163 11.5094 7.16243 11.7037C6.80857 11.8981 6.41141 12 6.00771 12C5.60402 12 5.20686 11.8981 4.85299 11.7037C4.49913 11.5094 4.20001 11.2288 3.98334 10.8881C3.58916 10.9765 3.17905 10.9639 2.79103 10.8515C2.40301 10.7391 2.04964 10.5304 1.7637 10.245C1.47776 9.95952 1.26849 9.60646 1.1553 9.21852C1.04211 8.83059 1.02867 8.42034 1.11622 8.02582C0.774297 7.80935 0.492658 7.50988 0.297499 7.15528C0.102339 6.80067 0 6.40245 0 5.99765C0 5.59285 0.102339 5.19462 0.297499 4.84002C0.492658 4.48541 0.774297 4.18595 1.11622 3.96947Z"
                            fill="#0070C5"
                          />
                          <path
                            d="M3.42773 5.99993L5.14202 7.71422L8.57059 4.28564"
                            stroke="white"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </g>
                        <defs>
                          <clipPath id="clip0_624_28715">
                            <rect width="12" height="12" fill="white" />
                          </clipPath>
                        </defs>
                      </svg>
                    </div>
                    <p>@jojo_crypto_web3</p>
                  </div>
                </div>
                <div className="author__right">
                  <button className="share">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M7 1.16675V8.75008"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M9.33268 3.50008L6.99935 1.16675L4.66602 3.50008"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M2.33398 7V11.6667C2.33398 11.9761 2.4569 12.2728 2.67569 12.4916C2.89449 12.7104 3.19123 12.8333 3.50065 12.8333H10.5007C10.8101 12.8333 11.1068 12.7104 11.3256 12.4916C11.5444 12.2728 11.6673 11.9761 11.6673 11.6667V7"
                        stroke="#0070C5"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    Share
                  </button>
                  <button className="follow">Follow</button>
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
                    8 min ago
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
                    21.3K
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
                    25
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
                    1.4k
                  </span>
                </div>
                <div className="socials__right">
                  <span className="crypto__spam">
                    <img src="/assets/crypto/solana.svg" alt="" />
                    SOL
                  </span>
                  <span className="crypto__spam">
                    <img src="/assets/crypto/eth.svg" alt="" />
                    ETH
                  </span>
                  <span className="crypto__spam">
                    <img src="/assets/crypto/bnb.svg" alt="" />
                    BNB
                  </span>
                  <span className="crypto__spam">
                    <img src="/assets/crypto/xrp.svg" alt="" />
                    XRP
                  </span>
                </div>
              </div>
            </div>
            <p className="specific_article__p">
              Ethereum (ETH) saw a modest 1.2% gain on Thursday to trade at
              $4,250 after falling sharply this week as investors closely watch
              macroeconomic indicators.
              <span>
                New data suggest that the short-term turbulence may be the reset
                that strengthens the leading altcoin’s next upward leg.
              </span>
            </p>
            <div className="detail">
              <h2 className="heading_second">Diverging Trends Emerge</h2>
              <p className="specific_article__p">
                Ethereum is showing a market split. Spot flows remain subdued
                while futures markets run hot, which highlights a diverging
                short- and medium-term. According to CryptoQuant’s analysis,
                exchange reserves of ETH have edged higher in recent days, which
                points to an increased availability for selling that could
                create near-term price pressure, though the buildup is not yet
                at worrying levels.
                <span>
                  On the derivatives side of things, the picture looks far more
                  heated. Futures taker CVD over the past 90 days remains skewed
                  toward sells, which indicates that traders are hesitant to
                  take on fresh long exposure around $4,300. Adding to the
                  caution, Ethereum’s futures volume “bubble map” is flashing
                  red clusters near recent highs. This is a sign of overheating
                  that often leads to forced liquidations and sharp volatility
                  swings.
                </span>
                <span>
                  In the short term, CryptoQuant warned that leverage-heavy
                  positioning makes Ethereum vulnerable to a correction toward
                  the $3,950-$4,100 support band, particularly if a liquidation
                  cascade unfolds. However, the medium-term outlook remains
                  constructive and is backed by strong structural drivers.
                </span>
                <span>
                  Ongoing inflows into ETH-based ETFs, corporate adoption of
                  Ethereum for treasury strategies, and its expanding role in
                  real-world asset (RWA) tokenization continue to strengthen
                  this demand.
                </span>
                <span>
                  The likely outcome, according to market watchers, is a
                  “volatility reset” over the coming weeks. Short-lived dips
                  triggered by liquidations could clear excess leverage and set
                  the stage for renewed spot-driven buying. If exchange reserves
                  stabilize and sell-side dominance in futures subsides,
                  Ethereum has room to reclaim $4,300 and extend its rally.
                </span>
              </p>
            </div>
            <span className="quote">
              “Short-term turbulence, medium-term strength. Ethereum remains one
              of the best-supported assets, but a pullback may be the necessary
              prelude to the next rally.”
            </span>
            <div className="detail">
              <h2 className="heading_second">
                Is the “Flippening” Finally Here?
              </h2>
              <p className="specific_article__p">
                Ethereum treasury companies have played a major role in
                cushioning the price of the crypto asset this year. In fact,
                analyst Miles Deutscher found that Ethereum is increasingly
                challenging Bitcoin’s dominance in corporate treasury stock
                trading.
                <span>
                  Trading volumes in ETH-focused firms such as BitMine Immersion
                  Technologies and SharpLink Gaming have surged significantly.
                  BMNR even overtook Michael Saylor’s Strategy in daily volume.
                  BMNR now averages nearly 48 million shares traded daily,
                  compared with MSTR’s 12 million, while its dollar volume ranks
                  tenth among US stocks at $6.4 billion. BitMine has also become
                  the largest ETH treasury holder with 1.5 million ETH.
                </span>
                <span>
                  Meanwhile, weekly ETH spot trading volumes have tripled
                  Bitcoin’s, in what appears to be a real-time “flippening.”
                </span>
              </p>
            </div>
            <div className="locked_article">
              <h3 className="locked__heading">Read Beyond the Lock</h3>
              <p className="locked__p">
                Join our community to explore the full article and discover more
                premium resources.
              </p>
              <button className="locked__btn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M11.0833 6.4165H2.91667C2.27233 6.4165 1.75 6.93884 1.75 7.58317V11.6665C1.75 12.3108 2.27233 12.8332 2.91667 12.8332H11.0833C11.7277 12.8332 12.25 12.3108 12.25 11.6665V7.58317C12.25 6.93884 11.7277 6.4165 11.0833 6.4165Z"
                    stroke="white"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M4.08399 6.41651V4.08318C4.08326 3.35987 4.35132 2.6621 4.83612 2.12532C5.32092 1.58853 5.98789 1.25104 6.70753 1.17835C7.42717 1.10566 8.14815 1.30296 8.73051 1.73194C9.31287 2.16093 9.71505 2.79101 9.85899 3.49985"
                    stroke="white"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                Unlock Full Access
              </button>
            </div>
          </div>

          <div className="specific_bottom">
            <div className="articles__main">
              <div className="articles__top">
                <h3>Related Articles</h3>
              </div>

              <div className="articles">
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
                          <button className="follow follow_blue">Follow</button>
                        )}
                      </div>
                      <div className="article__info">
                        <div className="img__prnt">
                          <img className="userimg" src={article.img} alt="" />
                          <span
                            className={`locked ${
                              article.locked ? "" : "d-none"
                            }`}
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

                  <button className="see__all">
                    See All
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
                </>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SpecificArticle;
