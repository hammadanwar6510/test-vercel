import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
const Detailtestnet = () => {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [isOpen, setIsOpen] = useState(false); // State to manage dropdown visibility

  const onChange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  const handleCancel = () => {
    setStartDate(null);
    setEndDate(null);
    setIsOpen(false);
  };

  const handleApply = () => {
    console.log("Start Date:", startDate);
    console.log("End Date:", endDate);
    setIsOpen(false);
  };
  return (
    <>
      <section className="maindetail">
        <div className="small-container ">
          <div className="upperboxmain">
            <h4 className="heading">Orion Protocol on Testnet</h4>
            <p>
              Ethereum (ETH) saw a modest 1.2% gain on Thursday to trade at
              $4,250 after falling sharply this week as investors closely watch
              macroeconomic indicators. New data suggest that the short-term
            </p>
            <div className="mainimage">
              <img
                src="\assets\exploreimgs\orion.svg"
                alt="img"
                className="img-fluid innerimage"
              />
            </div>
            <div className="cryptobox">
              <div className="left">
                <div className="prfoile_img_main">
                  <img
                    src="\assets\exploreimgs\secondimage.svg"
                    alt="img"
                    className="img_profile_user"
                  />
                </div>
                <p className="leftpara">JoJo Crypto</p>
              </div>
              <div className="right">
                <div className="first">
                  <h6 className="date">Event Date</h6>
                  <h6>26 Aug, 2025</h6>
                </div>
                <span
                  className={`calendarpsan ${isOpen ? "active" : ""}`}
                  onClick={() => setIsOpen(!isOpen)}
                >
                  Add to Calender
                </span>
                {isOpen && (
                  <div className="datepicker-dropdown">
                    <DatePicker
                      selected={startDate}
                      onChange={onChange}
                      startDate={startDate}
                      endDate={endDate}
                      selectsRange
                      inline
                    />
                    {/* <div className="dropdown-buttons">
                      <button onClick={handleCancel} className="cancel-btn">
                        Clear
                      </button>
                      <button onClick={handleApply} className="apply-btn">
                        Apply
                      </button>
                    </div> */}
                  </div>
                )}
              </div>
            </div>
            <div className="textparabottom">
              <p className="paraeth">
                Ethereum (ETH) saw a modest 1.2% gain on Thursday to trade at
                $4,250 after falling sharply this week as investors closely
                watch macroeconomic indicators.
              </p>
              <p className="paraeth">
                New data suggest that the short-term turbulence may be the reset
                that strengthens the leading altcoin’s next upward leg.
              </p>
            </div>
            <div className="divergingparent">
              <h3 className="divi">Diverging Trends Emerge</h3>
              <p className="divering">
                Ethereum is showing a market split. Spot flows remain subdued
                while futures markets run hot, which highlights a diverging
                short- and medium-term. According to CryptoQuant’s analysis,
                exchange reserves of ETH have edged higher in recent days, which
                points to an increased availability for selling that could
                create near-term price pressure, though the buildup is not yet
                at worrying levels.
              </p>
              <p className="divering">
                On the derivatives side of things, the picture looks far more
                heated. Futures taker CVD over the past 90 days remains skewed
                toward sells, which indicates that traders are hesitant to take
                on fresh long exposure around $4,300. Adding to the caution,
                Ethereum’s futures volume “bubble map” is flashing red clusters
                near recent highs. This is a sign of overheating that often
                leads to forced liquidations and sharp volatility swings.
              </p>
              <p className="divering">
                In the short term, CryptoQuant warned that leverage-heavy
                positioning makes Ethereum vulnerable to a correction toward the
                $3,950-$4,100 support band, particularly if a liquidation
                cascade unfolds. However, the medium-term outlook remains
                constructive and is backed by strong structural drivers.
              </p>
              <p className="divering">
                Ongoing inflows into ETH-based ETFs, corporate adoption of
                Ethereum for treasury strategies, and its expanding role in
                real-world asset (RWA) tokenization continue to strengthen this
                demand.
              </p>
              <p className="divering">
                The likely outcome, according to market watchers, is a
                “volatility reset” over the coming weeks. Short-lived dips
                triggered by liquidations could clear excess leverage and set
                the stage for renewed spot-driven buying. If exchange reserves
                stabilize and sell-side dominance in futures subsides, Ethereum
                has room to reclaim $4,300 and extend its rally.
              </p>
            </div>
            <div className="short">
              <h6 className="textshort">
                “Short-term turbulence, medium-term strength. Ethereum remains
                one of the best-supported assets, but a pullback may be the
                necessary prelude to the next rally.”
              </h6>
            </div>
            <div className="divergingparent">
              <h3 className="divi">Is the “Flippening” Finally Here?</h3>
              <p className="divering">
                Ethereum treasury companies have played a major role in
                cushioning the price of the crypto asset this year. In fact,
                analyst Miles Deutscher found that Ethereum is increasingly
                challenging Bitcoin’s dominance in corporate treasury stock
                trading.
              </p>
              <p className="divering">
                Trading volumes in ETH-focused firms such as BitMine Immersion
                Technologies and SharpLink Gaming have surged significantly.
                BMNR even overtook Michael Saylor’s Strategy in daily volume.
                BMNR now averages nearly 48 million shares traded daily,
                compared with MSTR’s 12 million, while its dollar volume ranks
                tenth among US stocks at $6.4 billion. BitMine has also become
                the largest ETH treasury holder with 1.5 million ETH.
              </p>
              <p className="divering">
                Meanwhile, weekly ETH spot trading volumes have tripled
                Bitcoin’s, in what appears to be a real-time “flippening.”
              </p>
            </div>
          </div>
          <div className="lowermainbox">
            <div className="innerboxmain">
              <div className="upperhead">
                <div className="lefthead">
                  <h2>Related Events</h2>
                </div>
              </div>
              <div className="maincards">
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
                <div className="innercard">
                  <div className="upperimage">
                    <img
                      src="\assets\exploreimgs\firstimage.svg"
                      alt="img"
                      className="img-fluid innerimg"
                    />
                  </div>
                  <div className="viction">
                    <div className="leftviction">
                      <img
                        src="\assets\exploreimgs\cardinnerpic.svg"
                        alt="img"
                        className="img-fluid"
                      />
                      <h6>Viction</h6>
                    </div>
                    <p className="datepara">26 Aug, 2025</p>
                  </div>
                  <div className="brdr"></div>
                  <div className="contentcards">
                    <h2>Orion Protocol on Testnet</h2>
                    <p>
                      Launching the Orion Testnet: enhancing liquidity and
                      security features for better trading experiences on the
                      Viction chain.
                    </p>
                    <div className="twicebtn">
                      <button>Launch</button>
                      <button>Test/Trial</button>
                    </div>
                  </div>
                </div>
              </div>
              <button className="seeall">
                See All{" "}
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
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Detailtestnet;
