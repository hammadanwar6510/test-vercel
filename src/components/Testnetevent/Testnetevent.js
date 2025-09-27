import Link from "next/link";
import React from "react";
import Dropdown from "react-bootstrap/Dropdown";
import Pagination from "react-bootstrap/Pagination";

const Testnetevent = () => {
  return (
    <>

      <section className="maineventsss">
        <div className="small-container ">
          <div className="eventsbox">
            <div className="innerboxmain">
              <div className="upperhead">
                <div className="lefthead">
                  <h2>Events</h2>
                </div>
                <div className="righthead">
                  <div className="maindrop">
                    <Dropdown>
                      <Dropdown.Toggle className="mainbtnn" id="dropdown-basic">
                        Sort By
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
              <div className="maincards">
                <Link href="/detailtestnet">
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
                </Link>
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
              <div className="mainparent">
                <div className="left">
                  <p className="para">Showing 1 - 100 out of 9509</p>
                  <div className="maindrop">
                    <Dropdown>
                      <Dropdown.Toggle id="dropdown-basic">
                        10{" "}
                     <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 12 12" fill="none">
  <path d="M3 4.5L6 7.5L9 4.5" stroke="#141519" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
                      </Dropdown.Toggle>
                      <Dropdown.Menu>
                        <Dropdown.Item href="#/action-1">
                          10{" "}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="10"
                            viewBox="0 0 12 10"
                            fill="none"
                          >
                            <path
                              d="M2 5.19997L4.54531 8L10 2"
                              stroke="#724EF7"
                              stroke-width="1.5"
                              stroke-linecap="square"
                            />
                          </svg>
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-2">30</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">50</Dropdown.Item>
                        <Dropdown.Item href="#/action-4">100</Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
 <div className="right">
  <img
    src="/assets/exploreimgs/arrowleft.png"
    alt="img"
    className="img-fluid"
  />

  <Pagination>
    <Pagination.Item active>{1}</Pagination.Item>
    <Pagination.Item>{2}</Pagination.Item>
    <Pagination.Item>{3}</Pagination.Item>
    <Pagination.Item>{5}</Pagination.Item>
    <Pagination.Ellipsis />
    <Pagination.Item>{96}</Pagination.Item>
  </Pagination>

  <img
    src="/assets/exploreimgs/arrowright.png"
    alt="img"
    className="img-fluid"
  />
</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Testnetevent;
