import { style } from "@mui/system";
import React from "react";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import Accordion from "react-bootstrap/Accordion";
const Profilesetting = () => {
  return (
    <>
      <section className="mainprofile">
        <div className="parentprofiletabss">
          <div className="maintabs">
            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
              <Row>
                <Col sm={3} style={{ padding: 0 }}>
                  <h2 className="headingmainnnn">Profile settings</h2>
                  <Nav variant="pills" className="flex-column">
                    <Nav.Item>
                      <Nav.Link eventKey="first">
                        <div className="mainparents">
                          <div className="left">
                            <span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M7.6875 9.875H4.875C4.21196 9.875 3.57607 10.1384 3.10723 10.6072C2.63839 11.0761 2.375 11.712 2.375 12.375V13.625"
                                  stroke="#0070C5"
                                  stroke-width="1.07143"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M13.8606 10.8913C14.1096 10.6423 14.2495 10.3046 14.2495 9.95253C14.2495 9.60043 14.1096 9.26275 13.8606 9.01378C13.6117 8.76481 13.274 8.62494 12.9219 8.62494C12.5698 8.62494 12.2321 8.76481 11.9831 9.01378L9.47688 11.5213C9.32828 11.6698 9.21951 11.8534 9.16062 12.055L8.6375 13.8488C8.62181 13.9026 8.62087 13.9596 8.63478 14.0138C8.64868 14.0681 8.67692 14.1176 8.71653 14.1573C8.75614 14.1969 8.80567 14.2251 8.85994 14.239C8.91421 14.2529 8.97122 14.252 9.025 14.2363L10.8187 13.7132C11.0204 13.6543 11.204 13.5455 11.3525 13.3969L13.8606 10.8913Z"
                                  stroke="#0070C5"
                                  stroke-width="1.07143"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M6.75 7.375C8.13071 7.375 9.25 6.25571 9.25 4.875C9.25 3.49429 8.13071 2.375 6.75 2.375C5.36929 2.375 4.25 3.49429 4.25 4.875C4.25 6.25571 5.36929 7.375 6.75 7.375Z"
                                  stroke="#0070C5"
                                  stroke-width="1.07143"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </span>
                            <p className="setting">Profile Settings</p>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M12 5.33331L14.6667 7.99998L12 10.6666"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.33398 8H14.6673"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="second">
                        <div className="mainparents">
                          <div className="left">
                            <span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M5.25 2.91669V5.25002"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M5.83398 5.25H4.66732C4.34515 5.25 4.08398 5.51117 4.08398 5.83333V8.16667C4.08398 8.48883 4.34515 8.75 4.66732 8.75H5.83398C6.15615 8.75 6.41732 8.48883 6.41732 8.16667V5.83333C6.41732 5.51117 6.15615 5.25 5.83398 5.25Z"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M5.25 8.75V9.91667"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M9.91602 1.75V2.91667"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M10.5 2.91669H9.33333C9.01117 2.91669 8.75 3.17785 8.75 3.50002V7.00002C8.75 7.32219 9.01117 7.58335 9.33333 7.58335H10.5C10.8222 7.58335 11.0833 7.32219 11.0833 7.00002V3.50002C11.0833 3.17785 10.8222 2.91669 10.5 2.91669Z"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M9.91602 7.58331V9.33331"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M1.75 1.75V11.0833C1.75 11.3928 1.87292 11.6895 2.09171 11.9083C2.3105 12.1271 2.60725 12.25 2.91667 12.25H12.25"
                                  stroke="#0070C5"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </span>
                            <p className="setting">Price Alerts</p>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M12 5.33331L14.6667 7.99998L12 10.6666"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.33398 8H14.6673"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="third">
                        <div className="mainparents">
                          <div className="left">
                            <span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M11.125 9.25H11.1308"
                                  stroke="#0070C5"
                                  stroke-width="1.07143"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M4.875 4.875H12.375C12.7065 4.875 13.0245 5.0067 13.2589 5.24112C13.4933 5.47554 13.625 5.79348 13.625 6.125V12.375C13.625 12.7065 13.4933 13.0245 13.2589 13.2589C13.0245 13.4933 12.7065 13.625 12.375 13.625H3.625C3.29348 13.625 2.97554 13.4933 2.74112 13.2589C2.5067 13.0245 2.375 12.7065 2.375 12.375V3.625C2.375 3.29348 2.5067 2.97554 2.74112 2.74112C2.97554 2.5067 3.29348 2.375 3.625 2.375H12.375"
                                  stroke="#0070C5"
                                  stroke-width="1.07143"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </span>
                            <p className="setting">Wallet Alert</p>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M12 5.33331L14.6667 7.99998L12 10.6666"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.33398 8H14.6673"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                      <Nav.Link eventKey="four">
                        <div className="mainparents">
                          <div className="left">
                            <span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="15"
                                height="15"
                                viewBox="0 0 15 15"
                                fill="none"
                              >
                                <path
                                  d="M6.41797 13.125C6.52768 13.315 6.68548 13.4728 6.8755 13.5825C7.06551 13.6922 7.28106 13.7499 7.50047 13.7499C7.71988 13.7499 7.93542 13.6922 8.12544 13.5825C8.31546 13.4728 8.47325 13.315 8.58297 13.125"
                                  stroke="#0070C5"
                                  stroke-width="1.04167"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M2.03829 9.57875C1.95665 9.66824 1.90276 9.77953 1.8832 9.89907C1.86364 10.0186 1.87924 10.1413 1.92811 10.2521C1.97698 10.363 2.057 10.4572 2.15845 10.5234C2.2599 10.5896 2.37841 10.6249 2.49954 10.625H12.4995C12.6207 10.625 12.7392 10.5899 12.8407 10.5238C12.9422 10.4577 13.0224 10.3636 13.0713 10.2528C13.1203 10.142 13.1361 10.0194 13.1167 9.89987C13.0973 9.78031 13.0436 9.66896 12.962 9.57937C12.1308 8.7225 11.2495 7.81188 11.2495 5C11.2495 4.00544 10.8545 3.05161 10.1512 2.34835C9.44793 1.64509 8.49411 1.25 7.49954 1.25C6.50498 1.25 5.55115 1.64509 4.84789 2.34835C4.14463 3.05161 3.74954 4.00544 3.74954 5C3.74954 7.81188 2.86767 8.7225 2.03829 9.57875Z"
                                  stroke="#0070C5"
                                  stroke-width="1.04167"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </span>
                            <p className="setting">Notification Settings</p>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M12 5.33331L14.6667 7.99998L12 10.6666"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.33398 8H14.6673"
                              stroke="#141519"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </Nav.Link>
                    </Nav.Item>
                  </Nav>
                </Col>
                <Col sm={9} style={{ padding: 0 }}>
                  <Tab.Content>
                    <Tab.Pane eventKey="first">
                      <div className="parentcontentmain">
                        <div className="innercard">
                          <div className="uppercardhead">
                            <div className="first">
                              <h3>Profile Settings</h3>
                              <p>
                                Edit account information and security settings.
                              </p>
                            </div>
                          </div>
                          <div className="portfolio">
                            <div className="leftmain">
                              <img
                                src="\assets\crypto\portfolio.svg"
                                alt="img"
                                className="img-fluid mainimg"
                              />
                            </div>
                            <div className="rightmain">
                              <h3>Portfolio Avatar</h3>
                              <p>
                                We recommend to upload images in 400x400
                                resolution. Max 5 MB in JPEG or PNG.
                              </p>
                            </div>
                          </div>
                          <div className="mainthreeinputs">
                            <div className="parentinput">
                              <p>Username</p>
                              <div className="mainnnn">
                                <input type="text" placeholder="Jhn4t1zhilh9" />
                                <span>12/20 characters</span>
                              </div>
                            </div>
                            <div className="parentinput">
                              <p>Display name</p>
                              <div className="mainnnn">
                                <input type="text" placeholder="John Doe" />
                                <span>8/20 characters</span>
                              </div>
                            </div>
                            <div className="parentinput">
                              <p>Password</p>
                              <div className="mainnnn">
                                <input
                                  type="text"
                                  placeholder="**************"
                                />
                                <span className="blue">Change</span>
                              </div>
                            </div>
                          </div>
                          <h4 className="account">Account</h4>
                          <div className="delbox">
                            <div className="leftdel">
                              <span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="14"
                                  viewBox="0 0 14 14"
                                  fill="none"
                                >
                                  <path
                                    d="M11.0827 3.5V11.6667C11.0827 11.9761 10.9598 12.2728 10.741 12.4916C10.5222 12.7104 10.2254 12.8333 9.91602 12.8333H4.08268C3.77326 12.8333 3.47652 12.7104 3.25772 12.4916C3.03893 12.2728 2.91602 11.9761 2.91602 11.6667V3.5"
                                    stroke="#EA3943"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M1.75 3.5H12.25"
                                    stroke="#EA3943"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M4.66602 3.50002V2.33335C4.66602 2.02393 4.78893 1.72719 5.00772 1.5084C5.22652 1.2896 5.52326 1.16669 5.83268 1.16669H8.16602C8.47543 1.16669 8.77218 1.2896 8.99097 1.5084C9.20977 1.72719 9.33268 2.02393 9.33268 2.33335V3.50002"
                                    stroke="#EA3943"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </svg>
                              </span>
                              <div className="deltext">
                                <h3>Account Deletion</h3>
                                <p>
                                  You can request your account to be deleted
                                  along with all your associated data.
                                </p>
                              </div>
                            </div>
                            <div className="rightdel">
                              <button>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="14"
                                  height="15"
                                  viewBox="0 0 14 15"
                                  fill="none"
                                >
                                  <path
                                    d="M5.83398 6.91669V10.4167"
                                    stroke="#EA3943"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M8.16602 6.91669V10.4167"
                                    stroke="#EA3943"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M11.0827 4V12.1667C11.0827 12.4761 10.9598 12.7728 10.741 12.9916C10.5222 13.2104 10.2254 13.3333 9.91602 13.3333H4.08268C3.77326 13.3333 3.47652 13.2104 3.25772 12.9916C3.03893 12.7728 2.91602 12.4761 2.91602 12.1667V4"
                                    stroke="#EA3943"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M1.75 4H12.25"
                                    stroke="#EA3943"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                  <path
                                    d="M4.66602 4.00002V2.83335C4.66602 2.52393 4.78893 2.22719 5.00772 2.0084C5.22652 1.7896 5.52326 1.66669 5.83268 1.66669H8.16602C8.47543 1.66669 8.77218 1.7896 8.99097 2.0084C9.20977 2.22719 9.33268 2.52393 9.33268 2.83335V4.00002"
                                    stroke="#EA3943"
                                    stroke-width="1.25"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                  />
                                </svg>
                                Request Account Deletion
                              </button>
                            </div>
                          </div>
                          <div className="lastbutton">
                            <button>Save Changes</button>
                          </div>
                        </div>
                      </div>
                    </Tab.Pane>
                    <Tab.Pane eventKey="second">
                      <div className="parentcontentmain">
                        <div className="innercard">
                          <div className="uppercardhead">
                            <div className="first">
                              <h3>Price Alerts</h3>
                              <p>Get notified when prices reach your target.</p>
                            </div>
                            <div className="alertbutton">
                              <button>Add New Price Alert</button>
                            </div>
                          </div>
                          <div className="ethhead">
                            <h6 className="lefttext">
                              <img
                                src="\assets\crypto\eth.svg"
                                alt="img"
                                className="img-fluid"
                              />
                              Ethereum
                            </h6>
                            <button className="add">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M2.91602 7H11.0827"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M7 2.91675V11.0834"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              Add
                            </button>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="red">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M9.33398 10.4167H12.834V6.91675"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.8327 10.4167L7.87435 5.45841L4.95768 8.37508L1.16602 4.58341"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Move down 10% / 24H</h6>
                                  <p>Created 21 Aug, 2025</p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M9.33398 4.58325H12.834V8.08325"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.8327 4.58325L7.87435 9.54159L4.95768 6.62492L1.16602 10.4166"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Move down 10% / 24H</h6>
                                  <p>Created 21 Aug, 2025</p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle1"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle1"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="ethhead">
                            <h6 className="lefttext">
                              <img
                                src="\assets\crypto\btc.svg"
                                alt="img"
                                className="img-fluid"
                              />
                              Bitcoin
                            </h6>
                            <button className="add">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M2.91602 7H11.0827"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M7 2.91675V11.0834"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              Add
                            </button>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="red">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M9.33398 10.4167H12.834V6.91675"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.8327 10.4167L7.87435 5.45841L4.95768 8.37508L1.16602 4.58341"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Move down 10% / 24H</h6>
                                  <p>Created 21 Aug, 2025</p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle2"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle2"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M9.33398 4.58325H12.834V8.08325"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.8327 4.58325L7.87435 9.54159L4.95768 6.62492L1.16602 10.4166"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Move down 10% / 24H</h6>
                                  <p>Created 21 Aug, 2025</p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle4"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle4"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="lastbutton">
                            <button>Save Changes</button>
                          </div>
                        </div>
                      </div>
                    </Tab.Pane>
                    <Tab.Pane eventKey="third">
                      <div className="parentcontentmain">
                        <div className="innercard">
                          <div className="uppercardhead">
                            <div className="first">
                              <h3>Wallet Alert</h3>
                              <p>
                                Get notified whenever a new Buy or Sell is made.
                              </p>
                            </div>
                          </div>
                          <div className="ethhead">
                            <div className="innerethhead">
                              <h6 className="lefttext">
                                <img
                                  src="\assets\crypto\blue.png"
                                  alt="img"
                                  className="img-fluid"
                                />
                                0x2222...xa2c
                              </h6>
                              <div className="twicebtnbtn">
                                <button className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M10.9375 4.82654H2.73438V4.49293L9.95312 3.90577V4.49293H10.9375V3.49209C10.9375 2.75814 10.3528 2.24304 9.63878 2.34646L3.04938 3.30327C2.33472 3.40735 1.75 4.09259 1.75 4.82654V11.4988C1.75 11.8527 1.88828 12.1921 2.13442 12.4424C2.38056 12.6927 2.7144 12.8333 3.0625 12.8333H10.9375C11.2856 12.8333 11.6194 12.6927 11.8656 12.4424C12.1117 12.1921 12.25 11.8527 12.25 11.4988V6.16099C12.25 5.80708 12.1117 5.46765 11.8656 5.21739C11.6194 4.96714 11.2856 4.82654 10.9375 4.82654ZM9.95312 9.50113C9.82381 9.50108 9.69577 9.47514 9.57632 9.42479C9.45687 9.37443 9.34834 9.30065 9.25693 9.20765C9.16552 9.11466 9.09303 9.00426 9.04358 8.88278C8.99413 8.76129 8.96871 8.6311 8.96875 8.49962C8.96879 8.36814 8.99431 8.23797 9.04383 8.11651C9.09336 7.99506 9.16593 7.88472 9.25739 7.79178C9.34886 7.69885 9.45744 7.62514 9.57693 7.57486C9.69641 7.52459 9.82447 7.49874 9.95378 7.49878C10.2149 7.49887 10.4654 7.60444 10.65 7.79225C10.8346 7.98007 10.9382 8.23476 10.9382 8.50029C10.9381 8.76581 10.8342 9.02043 10.6495 9.20813C10.4648 9.39582 10.2143 9.50121 9.95312 9.50113Z"
                                      fill="#07A468"
                                    />
                                  </svg>
                                  Active
                                </button>
                                <button className="whale">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M12.3574 5.63713C11.4955 5.36588 10.5396 5.309 9.1768 6.05057C8.22523 6.569 7.03961 6.92557 5.95898 6.66963C4.88055 6.41369 4.05148 5.47963 3.72336 4.31807C4.32492 4.01182 4.58305 2.72775 4.05805 2.11963C3.31867 2.36025 2.77617 2.79557 2.71273 3.4015C1.96461 2.98588 1.19898 3.21557 0.873047 3.559C1.55992 5.00057 2.81336 4.6965 2.81336 4.6965C2.81336 4.6965 2.70617 5.95213 2.93586 7.5665C2.94461 7.63432 2.96211 7.70213 2.97742 7.76994C3.0168 7.759 3.05836 7.75244 3.09992 7.75244C3.21805 7.75244 3.33398 7.80057 3.4193 7.89025C3.57461 8.0565 4.43211 8.90744 5.97648 9.36463C6.24336 9.44338 6.50148 9.50463 6.75523 9.55494C6.52117 10.5853 6.81648 11.8803 6.81648 11.8803C7.61273 11.7271 8.54023 10.979 8.78961 9.88525C8.80492 9.80432 8.81805 9.72775 8.83336 9.65119C9.46555 9.55494 10.0212 9.33182 10.5177 8.97088C10.6359 8.88557 10.743 8.80463 10.8437 8.72807C11.4255 8.28838 11.8871 7.94057 12.7315 7.94057C12.773 7.94057 12.8168 7.94057 12.8605 7.94275C12.8999 7.94275 12.9371 7.9515 12.9743 7.96244C13.2477 6.94744 13.2062 5.87994 12.3574 5.63494V5.63713ZM10.2815 7.409C10.0409 7.409 9.84398 7.21213 9.84398 6.9715C9.84398 6.73088 10.0409 6.534 10.2815 6.534C10.5221 6.534 10.719 6.73088 10.719 6.9715C10.719 7.21213 10.5221 7.409 10.2815 7.409ZM11.1565 4.56525C11.2768 4.56525 11.3752 4.46682 11.3752 4.3465V3.4715C11.3752 3.35119 11.2768 3.25275 11.1565 3.25275C11.0362 3.25275 10.9377 3.35119 10.9377 3.4715V4.3465C10.9377 4.46682 11.0362 4.56525 11.1565 4.56525ZM12.0315 4.12775C12.1518 4.12775 12.2502 4.02932 12.2502 3.909C12.2502 3.68588 12.3377 3.47588 12.4952 3.31619L12.6243 3.18713C12.7096 3.10182 12.7096 2.964 12.6243 2.87869C12.539 2.79338 12.4012 2.79338 12.3159 2.87869L12.1868 3.00775C11.9462 3.24838 11.8127 3.56775 11.8127 3.909C11.8127 4.02932 11.9112 4.12775 12.0315 4.12775ZM9.81773 2.87869C9.97523 3.03619 10.0627 3.24838 10.0627 3.4715C10.0627 3.59182 10.1612 3.69025 10.2815 3.69025C10.4018 3.69025 10.5002 3.59182 10.5002 3.4715C10.5002 3.13025 10.3668 2.81088 10.1262 2.57025L9.99711 2.44119C9.9118 2.35588 9.77398 2.35588 9.68867 2.44119C9.60336 2.5265 9.60336 2.66432 9.68867 2.74963L9.81773 2.8765V2.87869Z"
                                      fill="#9548FC"
                                    />
                                    <path
                                      d="M5.85344 9.78463C4.16906 9.28588 3.23719 8.33432 3.10156 8.18994C3.54781 9.34275 4.74656 10.4715 6.24719 10.9374C6.22531 10.6181 6.22094 10.2549 6.26031 9.894C6.12687 9.859 5.99125 9.824 5.85562 9.78463H5.85344ZM10.7753 9.32525C10.2919 9.67744 9.76469 9.90275 9.20469 10.0253C9.09531 10.4671 8.89406 10.8565 8.63812 11.1846C10.2109 11.1365 11.3375 10.6946 12.2037 9.60525C12.4378 9.30994 12.6719 8.86588 12.8447 8.38025C11.9369 8.34525 11.5912 8.73025 10.7753 9.32525Z"
                                      fill="#9548FC"
                                    />
                                  </svg>
                                  Whale
                                </button>
                              </div>
                            </div>

                            <button className="remove">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M10.5 3.5L3.5 10.5"
                                  stroke="#EA3943"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M3.5 3.5L10.5 10.5"
                                  stroke="#EA3943"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              Remove
                            </button>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M7 9.91667V1.75"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M3.5 6.41675L7 9.91675L10.5 6.41675"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M11.0827 12.25H2.91602"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Buy Alert</h6>
                                  <p>
                                    Get notified whenever a new buy is made.
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle9"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle9"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="red">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M10.5 5.25L7 1.75L3.5 5.25"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M7 1.75V9.91667"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M2.91602 12.25H11.0827"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Sell Alert</h6>
                                  <p>
                                    Get notified whenever a new sell is made.
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle13"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle13"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="orange">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M6.99935 11H2.33268C2.02326 11 1.72652 10.8771 1.50772 10.6583C1.28893 10.4395 1.16602 10.1428 1.16602 9.83333V5.16667C1.16602 4.85725 1.28893 4.5605 1.50772 4.34171C1.72652 4.12292 2.02326 4 2.33268 4H11.666C11.9754 4 12.2722 4.12292 12.491 4.34171C12.7098 4.5605 12.8327 4.85725 12.8327 5.16667V8.08333"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M10.5 7.5H10.5058"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M11.084 13.3333V9.83325"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.834 11.5833L11.084 9.83325L9.33398 11.5833"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M3.5 7.5H3.50583"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M7.00065 8.66659C7.64498 8.66659 8.16732 8.14425 8.16732 7.49992C8.16732 6.85559 7.64498 6.33325 7.00065 6.33325C6.35632 6.33325 5.83398 6.85559 5.83398 7.49992C5.83398 8.14425 6.35632 8.66659 7.00065 8.66659Z"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>{" "}
                                </span>
                                <div className="textparentttttt">
                                  <h6>Whale Transaction</h6>
                                  <p>
                                    Instant alerts on large tracked wallet
                                    transactions
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle16"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle16"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="ethhead">
                            <div className="innerethhead">
                              <h6 className="lefttext">
                                <img
                                  src="\assets\crypto\blue.png"
                                  alt="img"
                                  className="img-fluid"
                                />
                                0x2222...xa2c
                              </h6>
                              <div className="twicebtnbtn">
                                <button className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M10.9375 4.82654H2.73438V4.49293L9.95312 3.90577V4.49293H10.9375V3.49209C10.9375 2.75814 10.3528 2.24304 9.63878 2.34646L3.04938 3.30327C2.33472 3.40735 1.75 4.09259 1.75 4.82654V11.4988C1.75 11.8527 1.88828 12.1921 2.13442 12.4424C2.38056 12.6927 2.7144 12.8333 3.0625 12.8333H10.9375C11.2856 12.8333 11.6194 12.6927 11.8656 12.4424C12.1117 12.1921 12.25 11.8527 12.25 11.4988V6.16099C12.25 5.80708 12.1117 5.46765 11.8656 5.21739C11.6194 4.96714 11.2856 4.82654 10.9375 4.82654ZM9.95312 9.50113C9.82381 9.50108 9.69577 9.47514 9.57632 9.42479C9.45687 9.37443 9.34834 9.30065 9.25693 9.20765C9.16552 9.11466 9.09303 9.00426 9.04358 8.88278C8.99413 8.76129 8.96871 8.6311 8.96875 8.49962C8.96879 8.36814 8.99431 8.23797 9.04383 8.11651C9.09336 7.99506 9.16593 7.88472 9.25739 7.79178C9.34886 7.69885 9.45744 7.62514 9.57693 7.57486C9.69641 7.52459 9.82447 7.49874 9.95378 7.49878C10.2149 7.49887 10.4654 7.60444 10.65 7.79225C10.8346 7.98007 10.9382 8.23476 10.9382 8.50029C10.9381 8.76581 10.8342 9.02043 10.6495 9.20813C10.4648 9.39582 10.2143 9.50121 9.95312 9.50113Z"
                                      fill="#07A468"
                                    />
                                  </svg>
                                  Active
                                </button>
                                <button className="whale">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M12.3574 5.63713C11.4955 5.36588 10.5396 5.309 9.1768 6.05057C8.22523 6.569 7.03961 6.92557 5.95898 6.66963C4.88055 6.41369 4.05148 5.47963 3.72336 4.31807C4.32492 4.01182 4.58305 2.72775 4.05805 2.11963C3.31867 2.36025 2.77617 2.79557 2.71273 3.4015C1.96461 2.98588 1.19898 3.21557 0.873047 3.559C1.55992 5.00057 2.81336 4.6965 2.81336 4.6965C2.81336 4.6965 2.70617 5.95213 2.93586 7.5665C2.94461 7.63432 2.96211 7.70213 2.97742 7.76994C3.0168 7.759 3.05836 7.75244 3.09992 7.75244C3.21805 7.75244 3.33398 7.80057 3.4193 7.89025C3.57461 8.0565 4.43211 8.90744 5.97648 9.36463C6.24336 9.44338 6.50148 9.50463 6.75523 9.55494C6.52117 10.5853 6.81648 11.8803 6.81648 11.8803C7.61273 11.7271 8.54023 10.979 8.78961 9.88525C8.80492 9.80432 8.81805 9.72775 8.83336 9.65119C9.46555 9.55494 10.0212 9.33182 10.5177 8.97088C10.6359 8.88557 10.743 8.80463 10.8437 8.72807C11.4255 8.28838 11.8871 7.94057 12.7315 7.94057C12.773 7.94057 12.8168 7.94057 12.8605 7.94275C12.8999 7.94275 12.9371 7.9515 12.9743 7.96244C13.2477 6.94744 13.2062 5.87994 12.3574 5.63494V5.63713ZM10.2815 7.409C10.0409 7.409 9.84398 7.21213 9.84398 6.9715C9.84398 6.73088 10.0409 6.534 10.2815 6.534C10.5221 6.534 10.719 6.73088 10.719 6.9715C10.719 7.21213 10.5221 7.409 10.2815 7.409ZM11.1565 4.56525C11.2768 4.56525 11.3752 4.46682 11.3752 4.3465V3.4715C11.3752 3.35119 11.2768 3.25275 11.1565 3.25275C11.0362 3.25275 10.9377 3.35119 10.9377 3.4715V4.3465C10.9377 4.46682 11.0362 4.56525 11.1565 4.56525ZM12.0315 4.12775C12.1518 4.12775 12.2502 4.02932 12.2502 3.909C12.2502 3.68588 12.3377 3.47588 12.4952 3.31619L12.6243 3.18713C12.7096 3.10182 12.7096 2.964 12.6243 2.87869C12.539 2.79338 12.4012 2.79338 12.3159 2.87869L12.1868 3.00775C11.9462 3.24838 11.8127 3.56775 11.8127 3.909C11.8127 4.02932 11.9112 4.12775 12.0315 4.12775ZM9.81773 2.87869C9.97523 3.03619 10.0627 3.24838 10.0627 3.4715C10.0627 3.59182 10.1612 3.69025 10.2815 3.69025C10.4018 3.69025 10.5002 3.59182 10.5002 3.4715C10.5002 3.13025 10.3668 2.81088 10.1262 2.57025L9.99711 2.44119C9.9118 2.35588 9.77398 2.35588 9.68867 2.44119C9.60336 2.5265 9.60336 2.66432 9.68867 2.74963L9.81773 2.8765V2.87869Z"
                                      fill="#9548FC"
                                    />
                                    <path
                                      d="M5.85344 9.78463C4.16906 9.28588 3.23719 8.33432 3.10156 8.18994C3.54781 9.34275 4.74656 10.4715 6.24719 10.9374C6.22531 10.6181 6.22094 10.2549 6.26031 9.894C6.12687 9.859 5.99125 9.824 5.85562 9.78463H5.85344ZM10.7753 9.32525C10.2919 9.67744 9.76469 9.90275 9.20469 10.0253C9.09531 10.4671 8.89406 10.8565 8.63812 11.1846C10.2109 11.1365 11.3375 10.6946 12.2037 9.60525C12.4378 9.30994 12.6719 8.86588 12.8447 8.38025C11.9369 8.34525 11.5912 8.73025 10.7753 9.32525Z"
                                      fill="#9548FC"
                                    />
                                  </svg>
                                  Whale
                                </button>
                              </div>
                            </div>

                            <button className="remove">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                              >
                                <path
                                  d="M10.5 3.5L3.5 10.5"
                                  stroke="#EA3943"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M3.5 3.5L10.5 10.5"
                                  stroke="#EA3943"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                              Remove
                            </button>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="green">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M7 9.91667V1.75"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M3.5 6.41675L7 9.91675L10.5 6.41675"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M11.0827 12.25H2.91602"
                                      stroke="#16C784"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Buy Alert</h6>
                                  <p>
                                    Get notified whenever a new buy is made.
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle10"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle10"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="red">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 14 14"
                                    fill="none"
                                  >
                                    <path
                                      d="M10.5 5.25L7 1.75L3.5 5.25"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M7 1.75V9.91667"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M2.91602 12.25H11.0827"
                                      stroke="#EA3943"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>
                                </span>
                                <div className="textparentttttt">
                                  <h6>Sell Alert</h6>
                                  <p>
                                    Get notified whenever a new sell is made.
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle14"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle14"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <span className="orange">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="14"
                                    height="15"
                                    viewBox="0 0 14 15"
                                    fill="none"
                                  >
                                    <path
                                      d="M6.99935 11H2.33268C2.02326 11 1.72652 10.8771 1.50772 10.6583C1.28893 10.4395 1.16602 10.1428 1.16602 9.83333V5.16667C1.16602 4.85725 1.28893 4.5605 1.50772 4.34171C1.72652 4.12292 2.02326 4 2.33268 4H11.666C11.9754 4 12.2722 4.12292 12.491 4.34171C12.7098 4.5605 12.8327 4.85725 12.8327 5.16667V8.08333"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M10.5 7.5H10.5058"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M11.084 13.3333V9.83325"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M12.834 11.5833L11.084 9.83325L9.33398 11.5833"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M3.5 7.5H3.50583"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                    <path
                                      d="M7.00065 8.66659C7.64498 8.66659 8.16732 8.14425 8.16732 7.49992C8.16732 6.85559 7.64498 6.33325 7.00065 6.33325C6.35632 6.33325 5.83398 6.85559 5.83398 7.49992C5.83398 8.14425 6.35632 8.66659 7.00065 8.66659Z"
                                      stroke="#F7931A"
                                      stroke-width="1.25"
                                      stroke-linecap="round"
                                      stroke-linejoin="round"
                                    />
                                  </svg>{" "}
                                </span>
                                <div className="textparentttttt">
                                  <h6>Whale Transaction</h6>
                                  <p>
                                    Instant alerts on large tracked wallet
                                    transactions
                                  </p>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle17"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle17"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="lastbutton">
                            <button>Save Changes</button>
                          </div>
                        </div>
                      </div>
                    </Tab.Pane>
                    <Tab.Pane eventKey="four">
                      <div className="parentcontentmain">
                        <div className="innercard">
                          <div className="uppercardhead">
                            <div className="first">
                              <h3>Notification Settings</h3>
                              <p>
                                Select the kinds of notifications you’d like
                                receive to your email and in-app notifications
                                center
                              </p>
                            </div>
                          </div>
                          <div className="ethhead">
                            <h6 className="lefttext">Price Alert</h6>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <div className="btcpara">
                                  <h6>Bitcoin and Ethereum Movement</h6>
                                  <h5>
                                    You’ll be notified of important price
                                    milestones for Bitcoin and Ethereum.
                                  </h5>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle20"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle20"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <div className="left">
                                  <div className="btcpara">
                                    <h6>Favorites</h6>
                                    <h5>
                                      You’ll be notified of significant increase
                                      & decrease of coins in your favorites.
                                    </h5>
                                  </div>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle22"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle22"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="ethhead">
                            <h6 className="lefttext">Community</h6>
                          </div>
                          <div className="downnmaintext">
                            <div className="innermainnnn">
                              <div className="left">
                                <div className="btcpara">
                                  <h6>Follows</h6>
                                  <h5>
                                    You’ll be notified of significant increase
                                    You’ll be notified when someone follows your
                                    account
                                  </h5>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle24"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle24"
                                  ></label>
                                </div>
                              </div>
                            </div>
                            <div className="innermainnnn">
                              <div className="left">
                                <div className="btcpara">
                                  <h6>Likes</h6>
                                  <h5>
                                    You’ll be notified when someone likes your
                                    post
                                  </h5>
                                </div>
                              </div>
                              <div className="right">
                                <div class="toggle-switch">
                                  <input
                                    class="toggle-input"
                                    id="toggle27"
                                    type="checkbox"
                                  />
                                  <label
                                    class="toggle-label"
                                    for="toggle27"
                                  ></label>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="lastbutton">
                            <button>Save Changes</button>
                          </div>
                        </div>
                      </div>
                    </Tab.Pane>
                  </Tab.Content>
                </Col>
              </Row>
            </Tab.Container>
          </div>
        </div>
        <div className="mblview d-none">
          <div className="mainacc">
            <Accordion defaultActiveKey="0">
              <Accordion.Item eventKey="0">
                <Accordion.Header>
                  <div className="parenthead">
                    <img
                      src="\assets\crypto\Frame.svg"
                      alt="img"
                      className="img-fluid"
                    />
                    <h6>Profile Settings</h6>
                  </div>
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
                </Accordion.Header>
                <Accordion.Body>
                  <div className="innermainbox">
                    <div className="uppercardhead">
                      <h3>Profile Settings</h3>
                      <p>Edit account information and security settings.</p>
                    </div>
                    <div className="portfolio">
                      <div className="leftmain">
                        <img
                          src="\assets\crypto\portfolio.svg"
                          alt="img"
                          className="img-fluid mainimg"
                        />
                      </div>
                      <div className="rightmain">
                        <h3>Portfolio Avatar</h3>
                        <p>
                          We recommend to upload images in 400x400 resolution.
                          Max 5 MB in JPEG or PNG.
                        </p>
                      </div>
                    </div>
                    <div className="parentinput">
                      <div className="innerinput">
                        <p>Username</p>
                        <div className="jjjj">
                          <input type="text" placeholder="Jhn4t1zhilh9" />
                          <span>12/20 characters</span>
                        </div>
                      </div>
                      <div className="innerinput">
                        <p>Username</p>
                        <div className="jjjj">
                          <input type="text" placeholder="Jhn4t1zhilh9" />
                          <span>12/20 characters</span>
                        </div>
                      </div>
                      <div className="innerinput">
                        <p>Username</p>
                        <div className="jjjj">
                          <input type="text" placeholder="**************" />
                          <span className="blue">Change</span>
                        </div>
                      </div>
                    </div>
                    <h4 className="account">Account</h4>
                    <div className="delbox">
                      <div className="leftdel">
                        <span>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                          >
                            <path
                              d="M11.0827 3.5V11.6667C11.0827 11.9761 10.9598 12.2728 10.741 12.4916C10.5222 12.7104 10.2254 12.8333 9.91602 12.8333H4.08268C3.77326 12.8333 3.47652 12.7104 3.25772 12.4916C3.03893 12.2728 2.91602 11.9761 2.91602 11.6667V3.5"
                              stroke="#EA3943"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.75 3.5H12.25"
                              stroke="#EA3943"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M4.66602 3.50002V2.33335C4.66602 2.02393 4.78893 1.72719 5.00772 1.5084C5.22652 1.2896 5.52326 1.16669 5.83268 1.16669H8.16602C8.47543 1.16669 8.77218 1.2896 8.99097 1.5084C9.20977 1.72719 9.33268 2.02393 9.33268 2.33335V3.50002"
                              stroke="#EA3943"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </span>
                        <div className="deltext">
                          <h3>Account Deletion</h3>
                          <p>
                            You can request your account to be deleted along
                            with all your associated data.
                          </p>
                        </div>
                      </div>
                      <div className="rightdel">
                        <button>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="15"
                            viewBox="0 0 14 15"
                            fill="none"
                          >
                            <path
                              d="M5.83398 6.91669V10.4167"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M8.16602 6.91669V10.4167"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M11.0827 4V12.1667C11.0827 12.4761 10.9598 12.7728 10.741 12.9916C10.5222 13.2104 10.2254 13.3333 9.91602 13.3333H4.08268C3.77326 13.3333 3.47652 13.2104 3.25772 12.9916C3.03893 12.7728 2.91602 12.4761 2.91602 12.1667V4"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M1.75 4H12.25"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M4.66602 4.00002V2.83335C4.66602 2.52393 4.78893 2.22719 5.00772 2.0084C5.22652 1.7896 5.52326 1.66669 5.83268 1.66669H8.16602C8.47543 1.66669 8.77218 1.7896 8.99097 2.0084C9.20977 2.22719 9.33268 2.52393 9.33268 2.83335V4.00002"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                          Request Account Deletion
                        </button>
                      </div>
                    </div>
                    <div className="lastbutton">
                      <button>Save Changes</button>
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>
                  <div className="parenthead">
                    <img
                      src="\assets\crypto\Frame1.svg"
                      alt="img"
                      className="img-fluid"
                    />
                    <h6>Price Alerts</h6>
                  </div>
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
                </Accordion.Header>
                <Accordion.Body>
                  <div className="innermainbox">
                    <div className="uppercardhead forstyle">
                      <div className="pricepar">
                        <h3>Price Alerts</h3>
                        <p>Get notified when prices reach your target.</p>
                      </div>
                      <button className="altybtnnn">Add New Price Alert</button>
                    </div>
                    <div className="ethhead">
                      <h6 className="lefttext">
                        <img
                          src="\assets\crypto\eth.svg"
                          alt="img"
                          className="img-fluid"
                        />
                        Ethereum
                      </h6>
                      <button className="add">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2.91602 7H11.0827"
                            stroke="#0070C5"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7 2.91675V11.0834"
                            stroke="#0070C5"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Add
                      </button>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="red">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M9.33398 10.4167H12.834V6.91675"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.8327 10.4167L7.87435 5.45841L4.95768 8.37508L1.16602 4.58341"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Move down 10% / 24H</h6>
                            <p>Created 21 Aug, 2025</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle5"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle5"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M9.33398 4.58325H12.834V8.08325"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.8327 4.58325L7.87435 9.54159L4.95768 6.62492L1.16602 10.4166"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Move down 10% / 24H</h6>
                            <p>Created 21 Aug, 2025</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle6"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle6"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ethhead">
                      <h6 className="lefttext">
                        <img
                          src="\assets\crypto\btc.svg"
                          alt="img"
                          className="img-fluid"
                        />
                        Bitcoin
                      </h6>
                      <button className="add">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M2.91602 7H11.0827"
                            stroke="#0070C5"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7 2.91675V11.0834"
                            stroke="#0070C5"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Add
                      </button>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="red">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M9.33398 10.4167H12.834V6.91675"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.8327 10.4167L7.87435 5.45841L4.95768 8.37508L1.16602 4.58341"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Move down 10% / 24H</h6>
                            <p>Created 21 Aug, 2025</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle7"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle7"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M9.33398 4.58325H12.834V8.08325"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.8327 4.58325L7.87435 9.54159L4.95768 6.62492L1.16602 10.4166"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Move down 10% / 24H</h6>
                            <p>Created 21 Aug, 2025</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle8"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle8"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lastbutton">
                      <button>Save Changes</button>
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2">
                <Accordion.Header>
                  <div className="parenthead">
                    <img
                      src="\assets\crypto\blue.png"
                      alt="img"
                      className="img-fluid"
                    />
                    <h6>Wallet Alert</h6>
                  </div>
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
                </Accordion.Header>
                <Accordion.Body>
                  <div className="innermainbox">
                    <div className="uppercardhead">
                      <h3>Wallet Alert</h3>
                      <p>Get notified whenever a new Buy or Sell is made.</p>
                    </div>
                    <div className="ethhead forplacement">
                      <div className="innerethhead">
                        <h6 className="lefttext">
                          <img
                            src="\assets\crypto\blue.png"
                            alt="img"
                            className="img-fluid"
                          />
                          0x2222...xa2c
                        </h6>
                        <div className="twicebtnbtn">
                          <button className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M10.9375 4.82654H2.73438V4.49293L9.95312 3.90577V4.49293H10.9375V3.49209C10.9375 2.75814 10.3528 2.24304 9.63878 2.34646L3.04938 3.30327C2.33472 3.40735 1.75 4.09259 1.75 4.82654V11.4988C1.75 11.8527 1.88828 12.1921 2.13442 12.4424C2.38056 12.6927 2.7144 12.8333 3.0625 12.8333H10.9375C11.2856 12.8333 11.6194 12.6927 11.8656 12.4424C12.1117 12.1921 12.25 11.8527 12.25 11.4988V6.16099C12.25 5.80708 12.1117 5.46765 11.8656 5.21739C11.6194 4.96714 11.2856 4.82654 10.9375 4.82654ZM9.95312 9.50113C9.82381 9.50108 9.69577 9.47514 9.57632 9.42479C9.45687 9.37443 9.34834 9.30065 9.25693 9.20765C9.16552 9.11466 9.09303 9.00426 9.04358 8.88278C8.99413 8.76129 8.96871 8.6311 8.96875 8.49962C8.96879 8.36814 8.99431 8.23797 9.04383 8.11651C9.09336 7.99506 9.16593 7.88472 9.25739 7.79178C9.34886 7.69885 9.45744 7.62514 9.57693 7.57486C9.69641 7.52459 9.82447 7.49874 9.95378 7.49878C10.2149 7.49887 10.4654 7.60444 10.65 7.79225C10.8346 7.98007 10.9382 8.23476 10.9382 8.50029C10.9381 8.76581 10.8342 9.02043 10.6495 9.20813C10.4648 9.39582 10.2143 9.50121 9.95312 9.50113Z"
                                fill="#07A468"
                              />
                            </svg>
                            Active
                          </button>
                          <button className="whale">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M12.3574 5.63713C11.4955 5.36588 10.5396 5.309 9.1768 6.05057C8.22523 6.569 7.03961 6.92557 5.95898 6.66963C4.88055 6.41369 4.05148 5.47963 3.72336 4.31807C4.32492 4.01182 4.58305 2.72775 4.05805 2.11963C3.31867 2.36025 2.77617 2.79557 2.71273 3.4015C1.96461 2.98588 1.19898 3.21557 0.873047 3.559C1.55992 5.00057 2.81336 4.6965 2.81336 4.6965C2.81336 4.6965 2.70617 5.95213 2.93586 7.5665C2.94461 7.63432 2.96211 7.70213 2.97742 7.76994C3.0168 7.759 3.05836 7.75244 3.09992 7.75244C3.21805 7.75244 3.33398 7.80057 3.4193 7.89025C3.57461 8.0565 4.43211 8.90744 5.97648 9.36463C6.24336 9.44338 6.50148 9.50463 6.75523 9.55494C6.52117 10.5853 6.81648 11.8803 6.81648 11.8803C7.61273 11.7271 8.54023 10.979 8.78961 9.88525C8.80492 9.80432 8.81805 9.72775 8.83336 9.65119C9.46555 9.55494 10.0212 9.33182 10.5177 8.97088C10.6359 8.88557 10.743 8.80463 10.8437 8.72807C11.4255 8.28838 11.8871 7.94057 12.7315 7.94057C12.773 7.94057 12.8168 7.94057 12.8605 7.94275C12.8999 7.94275 12.9371 7.9515 12.9743 7.96244C13.2477 6.94744 13.2062 5.87994 12.3574 5.63494V5.63713ZM10.2815 7.409C10.0409 7.409 9.84398 7.21213 9.84398 6.9715C9.84398 6.73088 10.0409 6.534 10.2815 6.534C10.5221 6.534 10.719 6.73088 10.719 6.9715C10.719 7.21213 10.5221 7.409 10.2815 7.409ZM11.1565 4.56525C11.2768 4.56525 11.3752 4.46682 11.3752 4.3465V3.4715C11.3752 3.35119 11.2768 3.25275 11.1565 3.25275C11.0362 3.25275 10.9377 3.35119 10.9377 3.4715V4.3465C10.9377 4.46682 11.0362 4.56525 11.1565 4.56525ZM12.0315 4.12775C12.1518 4.12775 12.2502 4.02932 12.2502 3.909C12.2502 3.68588 12.3377 3.47588 12.4952 3.31619L12.6243 3.18713C12.7096 3.10182 12.7096 2.964 12.6243 2.87869C12.539 2.79338 12.4012 2.79338 12.3159 2.87869L12.1868 3.00775C11.9462 3.24838 11.8127 3.56775 11.8127 3.909C11.8127 4.02932 11.9112 4.12775 12.0315 4.12775ZM9.81773 2.87869C9.97523 3.03619 10.0627 3.24838 10.0627 3.4715C10.0627 3.59182 10.1612 3.69025 10.2815 3.69025C10.4018 3.69025 10.5002 3.59182 10.5002 3.4715C10.5002 3.13025 10.3668 2.81088 10.1262 2.57025L9.99711 2.44119C9.9118 2.35588 9.77398 2.35588 9.68867 2.44119C9.60336 2.5265 9.60336 2.66432 9.68867 2.74963L9.81773 2.8765V2.87869Z"
                                fill="#9548FC"
                              />
                              <path
                                d="M5.85344 9.78463C4.16906 9.28588 3.23719 8.33432 3.10156 8.18994C3.54781 9.34275 4.74656 10.4715 6.24719 10.9374C6.22531 10.6181 6.22094 10.2549 6.26031 9.894C6.12687 9.859 5.99125 9.824 5.85562 9.78463H5.85344ZM10.7753 9.32525C10.2919 9.67744 9.76469 9.90275 9.20469 10.0253C9.09531 10.4671 8.89406 10.8565 8.63812 11.1846C10.2109 11.1365 11.3375 10.6946 12.2037 9.60525C12.4378 9.30994 12.6719 8.86588 12.8447 8.38025C11.9369 8.34525 11.5912 8.73025 10.7753 9.32525Z"
                                fill="#9548FC"
                              />
                            </svg>
                            Whale
                          </button>
                        </div>
                      </div>

                      <button className="remove">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M10.5 3.5L3.5 10.5"
                            stroke="#EA3943"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M3.5 3.5L10.5 10.5"
                            stroke="#EA3943"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Remove
                      </button>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M7 9.91667V1.75"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M3.5 6.41675L7 9.91675L10.5 6.41675"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M11.0827 12.25H2.91602"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Buy Alert</h6>
                            <p>Get notified whenever a new buy is made.</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle11"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle11"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="red">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M10.5 5.25L7 1.75L3.5 5.25"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7 1.75V9.91667"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M2.91602 12.25H11.0827"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Sell Alert</h6>
                            <p>Get notified whenever a new sell is made.</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle15"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle15"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="orange">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M6.99935 11H2.33268C2.02326 11 1.72652 10.8771 1.50772 10.6583C1.28893 10.4395 1.16602 10.1428 1.16602 9.83333V5.16667C1.16602 4.85725 1.28893 4.5605 1.50772 4.34171C1.72652 4.12292 2.02326 4 2.33268 4H11.666C11.9754 4 12.2722 4.12292 12.491 4.34171C12.7098 4.5605 12.8327 4.85725 12.8327 5.16667V8.08333"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 7.5H10.5058"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M11.084 13.3335V9.8335"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.834 11.5835L11.084 9.8335L9.33398 11.5835"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M3.5 7.5H3.50583"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7.00065 8.66683C7.64498 8.66683 8.16732 8.14449 8.16732 7.50016C8.16732 6.85583 7.64498 6.3335 7.00065 6.3335C6.35632 6.3335 5.83398 6.85583 5.83398 7.50016C5.83398 8.14449 6.35632 8.66683 7.00065 8.66683Z"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Whale Transaction</h6>
                            <p>
                              Instant alerts on large tracked wallet
                              transactions
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle18"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle18"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ethhead forplacement">
                      <div className="innerethhead">
                        <h6 className="lefttext">
                          <img
                            src="\assets\crypto\blue.png"
                            alt="img"
                            className="img-fluid"
                          />
                          0x2222...xa2c
                        </h6>
                        <div className="twicebtnbtn">
                          <button className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M10.9375 4.82654H2.73438V4.49293L9.95312 3.90577V4.49293H10.9375V3.49209C10.9375 2.75814 10.3528 2.24304 9.63878 2.34646L3.04938 3.30327C2.33472 3.40735 1.75 4.09259 1.75 4.82654V11.4988C1.75 11.8527 1.88828 12.1921 2.13442 12.4424C2.38056 12.6927 2.7144 12.8333 3.0625 12.8333H10.9375C11.2856 12.8333 11.6194 12.6927 11.8656 12.4424C12.1117 12.1921 12.25 11.8527 12.25 11.4988V6.16099C12.25 5.80708 12.1117 5.46765 11.8656 5.21739C11.6194 4.96714 11.2856 4.82654 10.9375 4.82654ZM9.95312 9.50113C9.82381 9.50108 9.69577 9.47514 9.57632 9.42479C9.45687 9.37443 9.34834 9.30065 9.25693 9.20765C9.16552 9.11466 9.09303 9.00426 9.04358 8.88278C8.99413 8.76129 8.96871 8.6311 8.96875 8.49962C8.96879 8.36814 8.99431 8.23797 9.04383 8.11651C9.09336 7.99506 9.16593 7.88472 9.25739 7.79178C9.34886 7.69885 9.45744 7.62514 9.57693 7.57486C9.69641 7.52459 9.82447 7.49874 9.95378 7.49878C10.2149 7.49887 10.4654 7.60444 10.65 7.79225C10.8346 7.98007 10.9382 8.23476 10.9382 8.50029C10.9381 8.76581 10.8342 9.02043 10.6495 9.20813C10.4648 9.39582 10.2143 9.50121 9.95312 9.50113Z"
                                fill="#07A468"
                              />
                            </svg>
                            Active
                          </button>
                          <button className="whale">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M12.3574 5.63713C11.4955 5.36588 10.5396 5.309 9.1768 6.05057C8.22523 6.569 7.03961 6.92557 5.95898 6.66963C4.88055 6.41369 4.05148 5.47963 3.72336 4.31807C4.32492 4.01182 4.58305 2.72775 4.05805 2.11963C3.31867 2.36025 2.77617 2.79557 2.71273 3.4015C1.96461 2.98588 1.19898 3.21557 0.873047 3.559C1.55992 5.00057 2.81336 4.6965 2.81336 4.6965C2.81336 4.6965 2.70617 5.95213 2.93586 7.5665C2.94461 7.63432 2.96211 7.70213 2.97742 7.76994C3.0168 7.759 3.05836 7.75244 3.09992 7.75244C3.21805 7.75244 3.33398 7.80057 3.4193 7.89025C3.57461 8.0565 4.43211 8.90744 5.97648 9.36463C6.24336 9.44338 6.50148 9.50463 6.75523 9.55494C6.52117 10.5853 6.81648 11.8803 6.81648 11.8803C7.61273 11.7271 8.54023 10.979 8.78961 9.88525C8.80492 9.80432 8.81805 9.72775 8.83336 9.65119C9.46555 9.55494 10.0212 9.33182 10.5177 8.97088C10.6359 8.88557 10.743 8.80463 10.8437 8.72807C11.4255 8.28838 11.8871 7.94057 12.7315 7.94057C12.773 7.94057 12.8168 7.94057 12.8605 7.94275C12.8999 7.94275 12.9371 7.9515 12.9743 7.96244C13.2477 6.94744 13.2062 5.87994 12.3574 5.63494V5.63713ZM10.2815 7.409C10.0409 7.409 9.84398 7.21213 9.84398 6.9715C9.84398 6.73088 10.0409 6.534 10.2815 6.534C10.5221 6.534 10.719 6.73088 10.719 6.9715C10.719 7.21213 10.5221 7.409 10.2815 7.409ZM11.1565 4.56525C11.2768 4.56525 11.3752 4.46682 11.3752 4.3465V3.4715C11.3752 3.35119 11.2768 3.25275 11.1565 3.25275C11.0362 3.25275 10.9377 3.35119 10.9377 3.4715V4.3465C10.9377 4.46682 11.0362 4.56525 11.1565 4.56525ZM12.0315 4.12775C12.1518 4.12775 12.2502 4.02932 12.2502 3.909C12.2502 3.68588 12.3377 3.47588 12.4952 3.31619L12.6243 3.18713C12.7096 3.10182 12.7096 2.964 12.6243 2.87869C12.539 2.79338 12.4012 2.79338 12.3159 2.87869L12.1868 3.00775C11.9462 3.24838 11.8127 3.56775 11.8127 3.909C11.8127 4.02932 11.9112 4.12775 12.0315 4.12775ZM9.81773 2.87869C9.97523 3.03619 10.0627 3.24838 10.0627 3.4715C10.0627 3.59182 10.1612 3.69025 10.2815 3.69025C10.4018 3.69025 10.5002 3.59182 10.5002 3.4715C10.5002 3.13025 10.3668 2.81088 10.1262 2.57025L9.99711 2.44119C9.9118 2.35588 9.77398 2.35588 9.68867 2.44119C9.60336 2.5265 9.60336 2.66432 9.68867 2.74963L9.81773 2.8765V2.87869Z"
                                fill="#9548FC"
                              />
                              <path
                                d="M5.85344 9.78463C4.16906 9.28588 3.23719 8.33432 3.10156 8.18994C3.54781 9.34275 4.74656 10.4715 6.24719 10.9374C6.22531 10.6181 6.22094 10.2549 6.26031 9.894C6.12687 9.859 5.99125 9.824 5.85562 9.78463H5.85344ZM10.7753 9.32525C10.2919 9.67744 9.76469 9.90275 9.20469 10.0253C9.09531 10.4671 8.89406 10.8565 8.63812 11.1846C10.2109 11.1365 11.3375 10.6946 12.2037 9.60525C12.4378 9.30994 12.6719 8.86588 12.8447 8.38025C11.9369 8.34525 11.5912 8.73025 10.7753 9.32525Z"
                                fill="#9548FC"
                              />
                            </svg>
                            Whale
                          </button>
                        </div>
                      </div>

                      <button className="remove">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <path
                            d="M10.5 3.5L3.5 10.5"
                            stroke="#EA3943"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M3.5 3.5L10.5 10.5"
                            stroke="#EA3943"
                            stroke-width="1.25"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        Remove
                      </button>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="green">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M7 9.91667V1.75"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M3.5 6.41675L7 9.91675L10.5 6.41675"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M11.0827 12.25H2.91602"
                                stroke="#16C784"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Buy Alert</h6>
                            <p>Get notified whenever a new buy is made.</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle12"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle12"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="red">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 14 14"
                              fill="none"
                            >
                              <path
                                d="M10.5 5.25L7 1.75L3.5 5.25"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7 1.75V9.91667"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M2.91602 12.25H11.0827"
                                stroke="#EA3943"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Sell Alert</h6>
                            <p>Get notified whenever a new sell is made.</p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle15"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle15"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <span className="orange">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="15"
                              viewBox="0 0 14 15"
                              fill="none"
                            >
                              <path
                                d="M6.99935 11H2.33268C2.02326 11 1.72652 10.8771 1.50772 10.6583C1.28893 10.4395 1.16602 10.1428 1.16602 9.83333V5.16667C1.16602 4.85725 1.28893 4.5605 1.50772 4.34171C1.72652 4.12292 2.02326 4 2.33268 4H11.666C11.9754 4 12.2722 4.12292 12.491 4.34171C12.7098 4.5605 12.8327 4.85725 12.8327 5.16667V8.08333"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M10.5 7.5H10.5058"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M11.084 13.3335V9.8335"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M12.834 11.5835L11.084 9.8335L9.33398 11.5835"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M3.5 7.5H3.50583"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                              <path
                                d="M7.00065 8.66683C7.64498 8.66683 8.16732 8.14449 8.16732 7.50016C8.16732 6.85583 7.64498 6.3335 7.00065 6.3335C6.35632 6.3335 5.83398 6.85583 5.83398 7.50016C5.83398 8.14449 6.35632 8.66683 7.00065 8.66683Z"
                                stroke="#F7931A"
                                stroke-width="1.25"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </span>
                          <div className="textparentttttt">
                            <h6>Whale Transaction</h6>
                            <p>
                              Instant alerts on large tracked wallet
                              transactions
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle19"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle19"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lastbutton">
                      <button>Save Changes</button>
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="3">
                <Accordion.Header>
                  <div className="parenthead">
                    <img
                      src="\assets\crypto\Frame2.png"
                      alt="img"
                      className="img-fluid"
                    />
                    <h6>Notification Settings</h6>
                  </div>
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
                </Accordion.Header>
                <Accordion.Body>
                  <div className="innermainbox">
                    <div className="uppercardhead">
                      <h3>Notification Settings</h3>
                      <p>
                        Select the kinds of notifications you’d like receive to
                        your email and in-app notifications center
                      </p>
                    </div>
                    <div className="ethhead">
                      <h6 className="lefttext">Price Alert</h6>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <div className="textparentttttt">
                            <h6>Bitcoin and Ethereum Movement</h6>
                            <p>
                              You’ll be notified of important price milestones
                              for Bitcoin and Ethereum.
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle21"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle21"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <div className="textparentttttt">
                            <h6>Favorites</h6>
                            <p>
                              You’ll be notified of significant increase &
                              decrease of coins in your favorites.
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle23"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle23"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="ethhead">
                      <h6 className="lefttext">Community</h6>
                    </div>
                    <div className="downnmaintext">
                      <div className="innermainnnn">
                        <div className="left">
                          <div className="textparentttttt">
                            <h6>Follows</h6>
                            <p>
                              You’ll be notified when someone follows your
                              account
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle25"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle25"></label>
                          </div>
                        </div>
                      </div>
                      <div className="innermainnnn">
                        <div className="left">
                          <div className="textparentttttt">
                            <h6>Follows</h6>
                            <p>
                              You’ll be notified when someone follows your
                              account
                            </p>
                          </div>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle26"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle26"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="lastbutton">
                      <button>Save Changes</button>
                    </div>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profilesetting;
