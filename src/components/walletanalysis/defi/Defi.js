import React from "react";
import Accordion from "react-bootstrap/Accordion";
import { Dropdown } from "react-bootstrap";
const Defi = () => {
  return (
    <>
      <section className="defi_prnt">
        <div className="medium-container">
          <div className="mainbox">
            <div className="uppercontent">
              <h2>DeFi</h2>
              <div className="rightside">
                <Dropdown>
                  <Dropdown.Toggle variant="success" id="dropdown-basic">
                    All Chains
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
            <div className="total_assets_defi">
              <p className="defi_text">Total DeFi Assets</p>
              <div className="deft_assets">
                <h4 className="text_margin">$21,214.29</h4>
                <span className="assets_up_down">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="9"
                    height="9"
                    viewBox="0 0 9 9"
                    fill="none"
                  >
                    <path
                      d="M7.17707 5.52332L4.67707 3.02332C4.65385 3.00008 4.62628 2.98164 4.59593 2.96906C4.56558 2.95647 4.53305 2.95 4.5002 2.95C4.46734 2.95 4.43481 2.95647 4.40446 2.96906C4.37411 2.98164 4.34654 3.00008 4.32332 3.02332L1.82332 5.52332C1.78832 5.55828 1.76448 5.60285 1.75481 5.65137C1.74515 5.69989 1.7501 5.75019 1.76904 5.79589C1.78798 5.8416 1.82005 5.88066 1.8612 5.90813C1.90235 5.93559 1.95072 5.95023 2.0002 5.9502H7.0002C7.04967 5.95023 7.09804 5.93559 7.13919 5.90813C7.18034 5.88066 7.21241 5.8416 7.23135 5.79589C7.25029 5.75019 7.25524 5.69989 7.24558 5.65137C7.23592 5.60285 7.21207 5.55828 7.17707 5.52332Z"
                      fill="#16C784"
                    />
                  </svg>
                  1.05% (24h)
                </span>
              </div>
            </div>
            <div className="maintabsss">
              <div id="controlled-tab-example" className="bannertabs">
                <div className="acc_prnt_main" eventKey="Coins" title="Coins">
                  <div className="maincontent">
                    <div className="parentacc">
                      <div className="mainacc">
                        <Accordion defaultActiveKey="0">
                          <Accordion.Item eventKey="0">
                            <Accordion.Header>
                              <div className="parent">
                                <div className="second">
                                  <div className="parenttextacc">
                                    <div className="token_img_prnt">
                                      <img
                                        src="\assets\valuteanalysis\anonymous_svg.svg"
                                        alt=""
                                        className="token_img"
                                      />
                                    </div>
                                    <p className="text">Magpie XYZ</p>
                                  </div>
                                </div>
                                <h4 className="text_assets_defi">
                                  $151,079.73
                                </h4>
                              </div>
                            </Accordion.Header>
                            <Accordion.Body>
                              <div className="contentwrapper_cnt">
                                <h4 className="header_acc">Farming</h4>
                                <div className="accbodycnt">
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Pool
                                    </h4>
                                    <p className="text_under_acc">
                                      USDC + PT-syrupUSDC-28AUG2025 + PENDLE
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Deposit
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      USD Value
                                    </h4>
                                    <p className="text_under_acc">
                                      $102,047.28
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Reward
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\gift.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$272.92</h4>
                                          <h4 className="textsec">
                                            50.51 PENDLE
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="contentwrapper_cnt">
                                <h4 className="header_acc">Staked</h4>
                                <div className="accbodycnt">
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Pool
                                    </h4>
                                    <p className="text_under_acc">
                                      USDC + PT-syrupUSDC-28AUG2025 + PENDLE
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Deposit
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      USD Value
                                    </h4>
                                    <p className="text_under_acc">$53,986.61</p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Reward
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <div className="text_assets_defi"></div>
                                      </div>
                                    </div>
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
            <div className="maintabsss">
              <div id="controlled-tab-example" className="bannertabs">
                <div className="acc_prnt_main" eventKey="Coins" title="Coins">
                  <div className="maincontent">
                    <div className="parentacc">
                      <div className="mainacc margin_none">
                        <Accordion defaultActiveKey="2">
                          <Accordion.Item eventKey="0">
                            <Accordion.Header>
                              <div className="parent">
                                <div className="second">
                                  <div className="parenttextacc">
                                    <div className="token_img_prnt">
                                      <img
                                        src="\assets\valuteanalysis\anonymous_svg.svg"
                                        alt=""
                                        className="token_img"
                                      />
                                    </div>
                                    <p className="text">Tokemak</p>
                                  </div>
                                </div>
                                <h4 className="text_assets_defi">
                                  $151,079.73
                                </h4>
                              </div>
                            </Accordion.Header>
                            <Accordion.Body>
                              <div className="contentwrapper_cnt">
                                <h4 className="header_acc">Farming</h4>
                                <div className="accbodycnt">
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Pool
                                    </h4>
                                    <p className="text_under_acc">
                                      USDC + PT-syrupUSDC-28AUG2025 + PENDLE
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Deposit
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      USD Value
                                    </h4>
                                    <p className="text_under_acc">
                                      $102,047.28
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Reward
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\gift.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$272.92</h4>
                                          <h4 className="textsec">
                                            50.51 PENDLE
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <div className="contentwrapper_cnt">
                                <h4 className="header_acc">Staked</h4>
                                <div className="accbodycnt">
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Pool
                                    </h4>
                                    <p className="text_under_acc">
                                      USDC + PT-syrupUSDC-28AUG2025 + PENDLE
                                    </p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Deposit
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <img
                                          src="\assets\valuteanalysis\Recived.svg"
                                          alt=""
                                        />
                                        <div className="text_assets_defi">
                                          <h4 className="text">$81,462.02</h4>
                                          <h4 className="textsec">
                                            $81,462.02
                                          </h4>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      USD Value
                                    </h4>
                                    <p className="text_under_acc">$53,986.61</p>
                                  </div>
                                  <div className="firstcnt_acc">
                                    <h4 className="text_header_first_acc">
                                      Reward
                                    </h4>
                                    <div className="deposit_history">
                                      <div className="img_text_deposti">
                                        <div className="text_assets_defi"></div>
                                      </div>
                                    </div>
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
          </div>
        </div>
      </section>
    </>
  );
};

export default Defi;
