import React, { useState, useRef, useEffect } from "react";
import ProgressBar from "react-bootstrap/ProgressBar";
import Dropdown from "react-bootstrap/Dropdown";
import DatePicker from "react-datepicker";
import Modal from "react-bootstrap/Modal";
const Createportfoliobanner = () => {
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const [show1, setShow1] = useState(false);
  const handleClose1 = () => setShow1(false);
  const handleShow1 = () => setShow1(true);

  const [show2, setShow2] = useState(false);
  const handleClose2 = () => setShow2(false);
  const handleShow2 = () => setShow2(true);

  const [show3, setShow3] = useState(false);
  const handleClose3 = () => setShow3(false);
  const handleShow3 = () => setShow3(true);

  const [show6, setShow6] = useState(false);
  const handleClose6 = () => setShow6(false);
  const handleShow6 = () => setShow6(true);

  const [show4, setShow4] = useState(false);
  const handleClose4 = () => setShow4(false);
  const handleShow4 = () => setShow4(true);

  const [currentStep, setCurrentStep] = useState(1);
  const [fileName, setFileName] = useState("");

  const handleNextStep = (step) => {
    setCurrentStep(step);
  };

  const handlePreviousStep = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleApply = () => {
    console.log("Start Date:", startDate);
    console.log("End Date:", endDate);
    setIsOpen(false);
  };

  const [isOpen, setIsOpen] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const dropdownRef = useRef(null);

  // Outside click handler
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const onChange = (dates) => {
    const [start, end] = dates;
    setStartDate(start);
    setEndDate(end);
  };

  return (
    <>
      <section className="banner_prnt">
        <div className="bannnerchld">
          <video
            className="main-banner-video"
            muted="muted"
            playsinline="playsinline"
            autoPlay
            loop
            width="100%"
            id="myVideo"
          >
            <source
              src="\assets\landingassets\abstract-white-elegant-background-2025-09-02-05-46-31-utc.mp4"
              type="video/mp4"
            />
          </video>

          <div className="cnt_banner">
            <h1 className="heading_banner">
              Let’s get started with your first portfolio!
            </h1>
            <p className="text_banner">
              Track profits, losses and valuation all in one place.
            </p>
            <div className="card_prnt_portfolio">
              <div onClick={handleShow} className="first_card_portfolio">
                <img src="\assets\portfolio\valuteimg.svg" alt="" />
                <div className="cnt_text">
                  <h5 className="text_tag">Connect your wallet</h5>
                  <p className="para_cardone">
                    Simply enter your wallet address, no sign needed
                  </p>
                </div>
              </div>
              <div onClick={handleShow1} className="first_card_portfolio">
                <img src="\assets\portfolio\arrow_portfolio.svg" alt="" />
                <div className="cnt_text">
                  <h5 className="text_tag">Add transactions manually</h5>
                  <p className="para_cardone">
                    Simply enter your wallet address, no sign needed
                  </p>
                </div>
              </div>
              <div onClick={handleShow2} className="first_card_portfolio">
                <img src="\assets\portfolio\connectexchanges.svg" alt="" />
                <div className="cnt_text">
                  <h5 className="text_tag">Connect to Exchange</h5>
                  <p className="para_cardone">
                    Securely connect and sync assets from your exchange account.
                  </p>
                </div>
              </div>

              <div onClick={handleShow6} className="first_card_portfolio">
                <img src="\assets\portfolio\connectvalute.svg" alt="" />
                <div className="cnt_text">
                  <h5 className="text_tag">Connect to Wallet</h5>
                  <p className="para_cardone">
                    Simply enter your wallet address, no sign needed
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ADD YOUR WALLET */}
      <Modal className="wallet" show={show} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Connect you wallet
            <span>Simply enter your wallet address, no sign needed</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="uppercontent">
            <div className="inputcontent">
              <p>Wallet Address</p>
              <input type="text" placeholder="Enter Wallet Address" />
              <h6 className="bottomtext">
                We are only requesting view permissions. This does not give us
                access to your private keys nor the ability to move your assets.
              </h6>
            </div>
            <div className="inputcontent">
              <p>Portfolio Name</p>
              <input type="text" placeholder="Enter Portfolio Name" />
              <h6 className="bottomtext">0/24 characters</h6>
            </div>
            <div className="countbox">
              <div className="left">
                <h3>Count as my portfolio</h3>
                <h6>
                  Assets in this portfolio will be included in total value
                </h6>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle" type="checkbox" />
                  <label class="toggle-label" for="toggle"></label>
                </div>
              </div>
            </div>
          </div>
          <div className="lastbutton">
            <button>Create Connection</button>
          </div>
        </Modal.Body>
      </Modal>
      {/* ADD WALLET MANUALLY */}
      <Modal className="wallet" show={show1} onHide={handleClose1} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Add transactions manually
            <span>
              Enter all transactions details at your own pace to track your
              portfolio.
            </span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="uppercontent">
            <div className="inputcontent">
              <p>Portfolio Name</p>
              <input type="text" placeholder="Enter Portfolio Name" />
              <h6 className="bottomtext">0/24 characters</h6>
            </div>
            <div className="countbox">
              <div className="left">
                <h3>Count as my portfolio</h3>
                <h6>
                  Assets in this portfolio will be included in total value
                </h6>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle" type="checkbox" />
                  <label class="toggle-label" for="toggle"></label>
                </div>
              </div>
            </div>
          </div>
          <div className="lastbutton">
            <button>Create Connection</button>
          </div>
        </Modal.Body>
      </Modal>
      <Modal className="wallet" show={show2} onHide={handleClose2} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Connect to Exchange
            <span>
              Securely connect and sync assets from your exchange account.
            </span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="searchbox">
            <input type="text" placeholder="Search exchange" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M9.57527 9.57576L11.6663 11.6668L9.57527 9.57576ZM10.8179 6.5759C10.8179 8.91892 8.91849 10.8183 6.57548 10.8183C4.23241 10.8183 2.33301 8.91892 2.33301 6.5759C2.33301 4.23289 4.23241 2.3335 6.57548 2.3335C8.91849 2.3335 10.8179 4.23289 10.8179 6.5759Z"
                stroke="#141519"
                stroke-width="1.33333"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div className="parentcoins">
            <div
              onClick={() => {
                handleShow3();
                handleClose2();
              }}
              className="innercoin"
            >
              <div className="left">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_624_22349)">
                      <path
                        d="M4.89433 6.72301L8.00182 3.61678L11.1106 6.72554L12.9177 4.91715L8.00182 0L3.08594 4.91588L4.89433 6.72301Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M0 8.00077L1.80712 6.19238L3.61551 8.00077L1.80712 9.80789L0 8.00077Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M4.89433 9.27714L8.00182 12.3846L11.1106 9.27588L12.919 11.0817L8.00309 15.9989L3.08594 11.0855L4.89433 9.27714Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M12.3848 8.00077L14.1919 6.19238L16.0003 7.99951L14.1919 9.80916L12.3848 8.00077Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M9.83529 7.99948L8.00163 6.16455L6.64566 7.52053L6.48895 7.67596L6.16797 7.99695L8.00163 9.82935L9.83529 8.00074V7.99948Z"
                        fill="#F3BA2F"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_624_22349">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <p className="para">Binance</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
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
                      d="M8.13633 3.30716C10.0495 3.30716 11.5675 4.46895 12.1438 6.19697H16C15.3012 2.50293 12.2045 0 8.16726 0C3.58241 0 0 3.42672 0 8.01523C0 12.6037 3.49191 16 8.16726 16C12.114 16 15.2714 13.4971 15.9702 9.77258H12.1438C11.5973 11.5006 10.0793 12.6928 8.16612 12.6928C5.52427 12.6928 3.67292 10.6964 3.67292 8.01523C3.67407 5.30363 5.49563 3.30716 8.13633 3.30716Z"
                      fill="#0052FF"
                    />
                  </svg>
                </span>
                <p className="para">Coinbase</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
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
                      d="M9.02048 9.33281H4.97626C4.80432 9.33281 4.66499 9.19339 4.66499 9.02166V4.97739C4.66499 4.80566 4.80432 4.66624 4.97626 4.66624H9.02018C9.19212 4.66624 9.33146 4.80566 9.33146 4.97739V9.02166C9.33146 9.19371 9.19242 9.33281 9.02048 9.33281ZM4.35519 14H0.311273C0.139331 14 0 13.8606 0 13.6885V9.64427C0 9.47254 0.139331 9.33312 0.311273 9.33312H4.35489C4.52684 9.33312 4.66617 9.47254 4.66617 9.64427V13.6885C4.66617 13.8606 4.52713 14 4.35519 14ZM13.689 14H9.6448C9.47316 14 9.33383 13.8606 9.33383 13.6885V9.64427C9.33383 9.47254 9.47316 9.33312 9.6451 9.33312H13.6887C13.8607 9.33312 14 9.47254 14 9.64427V13.6885C14 13.8606 13.861 14 13.689 14ZM4.35519 4.66656H0.311273C0.139331 4.66656 0 4.52715 0 4.35541V0.310829C0 0.139097 0.139331 0 0.311273 0H4.35489C4.52684 0 4.66617 0.139414 4.66617 0.310829V4.35541C4.66617 4.52715 4.52713 4.66656 4.35519 4.66656ZM13.689 4.66656H9.6448C9.47316 4.66656 9.33383 4.52715 9.33383 4.35541V0.310829C9.33383 0.139097 9.47316 0 9.6451 0H13.6887C13.8607 0 14 0.139414 14 0.310829V4.35541C14 4.52715 13.861 4.66656 13.689 4.66656Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <p className="para">OKX</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="19"
                    viewBox="0 0 17 19"
                    fill="none"
                  >
                    <path
                      d="M12.1516 15.2814H11.011L9.64657 13.9968V13.3378L11.0594 11.9542V9.76348L12.9055 8.52808L15.0087 10.1592L12.1516 15.2814ZM7.43134 11.8228L7.64039 9.76348L6.94962 7.91875H11.0276L10.3535 9.76348L10.5459 11.8228H8.97246H7.43134ZM8.36247 13.9968L6.99809 15.2982H5.84175L2.96857 10.1592L5.08735 8.54483L6.94962 9.76348V11.9542L8.36247 13.3378V13.9968ZM5.8261 4.11361H12.1355L12.8899 7.40836H5.08785L5.8261 4.11361ZM8.98862 0.0126953L0.977539 4.75643V14.2439L8.98862 18.9876L17.0002 14.2439V4.75643L8.98862 0.0126953Z"
                      fill="#03316C"
                    />
                  </svg>
                </span>
                <p className="para">Crypto.com</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_624_22349)">
                      <path
                        d="M4.89433 6.72301L8.00182 3.61678L11.1106 6.72554L12.9177 4.91715L8.00182 0L3.08594 4.91588L4.89433 6.72301Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M0 8.00077L1.80712 6.19238L3.61551 8.00077L1.80712 9.80789L0 8.00077Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M4.89433 9.27714L8.00182 12.3846L11.1106 9.27588L12.919 11.0817L8.00309 15.9989L3.08594 11.0855L4.89433 9.27714Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M12.3848 8.00077L14.1919 6.19238L16.0003 7.99951L14.1919 9.80916L12.3848 8.00077Z"
                        fill="#F3BA2F"
                      />
                      <path
                        d="M9.83529 7.99948L8.00163 6.16455L6.64566 7.52053L6.48895 7.67596L6.16797 7.99695L8.00163 9.82935L9.83529 8.00074V7.99948Z"
                        fill="#F3BA2F"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_624_22349">
                        <rect width="16" height="16" fill="white" />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <p className="para">Binance</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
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
                      d="M8.13633 3.30716C10.0495 3.30716 11.5675 4.46895 12.1438 6.19697H16C15.3012 2.50293 12.2045 0 8.16726 0C3.58241 0 0 3.42672 0 8.01523C0 12.6037 3.49191 16 8.16726 16C12.114 16 15.2714 13.4971 15.9702 9.77258H12.1438C11.5973 11.5006 10.0793 12.6928 8.16612 12.6928C5.52427 12.6928 3.67292 10.6964 3.67292 8.01523C3.67407 5.30363 5.49563 3.30716 8.13633 3.30716Z"
                      fill="#0052FF"
                    />
                  </svg>
                </span>
                <p className="para">Coinbase</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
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
                      d="M9.02048 9.33281H4.97626C4.80432 9.33281 4.66499 9.19339 4.66499 9.02166V4.97739C4.66499 4.80566 4.80432 4.66624 4.97626 4.66624H9.02018C9.19212 4.66624 9.33146 4.80566 9.33146 4.97739V9.02166C9.33146 9.19371 9.19242 9.33281 9.02048 9.33281ZM4.35519 14H0.311273C0.139331 14 0 13.8606 0 13.6885V9.64427C0 9.47254 0.139331 9.33312 0.311273 9.33312H4.35489C4.52684 9.33312 4.66617 9.47254 4.66617 9.64427V13.6885C4.66617 13.8606 4.52713 14 4.35519 14ZM13.689 14H9.6448C9.47316 14 9.33383 13.8606 9.33383 13.6885V9.64427C9.33383 9.47254 9.47316 9.33312 9.6451 9.33312H13.6887C13.8607 9.33312 14 9.47254 14 9.64427V13.6885C14 13.8606 13.861 14 13.689 14ZM4.35519 4.66656H0.311273C0.139331 4.66656 0 4.52715 0 4.35541V0.310829C0 0.139097 0.139331 0 0.311273 0H4.35489C4.52684 0 4.66617 0.139414 4.66617 0.310829V4.35541C4.66617 4.52715 4.52713 4.66656 4.35519 4.66656ZM13.689 4.66656H9.6448C9.47316 4.66656 9.33383 4.52715 9.33383 4.35541V0.310829C9.33383 0.139097 9.47316 0 9.6451 0H13.6887C13.8607 0 14 0.139414 14 0.310829V4.35541C14 4.52715 13.861 4.66656 13.689 4.66656Z"
                      fill="black"
                    />
                  </svg>
                </span>
                <p className="para">OKX</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="19"
                    viewBox="0 0 17 19"
                    fill="none"
                  >
                    <path
                      d="M12.1516 15.2814H11.011L9.64657 13.9968V13.3378L11.0594 11.9542V9.76348L12.9055 8.52808L15.0087 10.1592L12.1516 15.2814ZM7.43134 11.8228L7.64039 9.76348L6.94962 7.91875H11.0276L10.3535 9.76348L10.5459 11.8228H8.97246H7.43134ZM8.36247 13.9968L6.99809 15.2982H5.84175L2.96857 10.1592L5.08735 8.54483L6.94962 9.76348V11.9542L8.36247 13.3378V13.9968ZM5.8261 4.11361H12.1355L12.8899 7.40836H5.08785L5.8261 4.11361ZM8.98862 0.0126953L0.977539 4.75643V14.2439L8.98862 18.9876L17.0002 14.2439V4.75643L8.98862 0.0126953Z"
                      fill="#03316C"
                    />
                  </svg>
                </span>
                <p className="para">Crypto.com</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          {/* <div className="lastbutton">
            <button>Create Connection</button>
          </div> */}
        </Modal.Body>
      </Modal>

      {/* Connect Binnace Account */}
      <Modal className="wallet" show={show3} onHide={handleClose3} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Connect Binance Account
            <span>Securely sync assets from your Binance account</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="parentstep">
            <div className="stepscontent">
              <div className="innerpublicpoll">
                <div className="stepmain">
                  {/* Step 1 */}
                  <div
                    className={`stepinner
    ${currentStep === 1 ? "active-step" : ""}
    ${currentStep > 1 ? "completed-step" : ""}`}
                  >
                    <span
                      className={`stepline ${
                        currentStep > 1
                          ? "completed"
                          : currentStep === 1
                          ? "active"
                          : ""
                      }`}
                    >
                      {currentStep > 1 ? (
                        <img
                          src="\assets\bluetick.svg"
                          alt="img"
                          className="img-fluid imgblue"
                        />
                      ) : (
                        1
                      )}
                    </span>
                    <p
                      className={`steppara ${
                        currentStep >= 1 ? "whitepara" : ""
                      }`}
                    >
                      API Sync
                    </p>
                  </div>
                  <img src="\assets\lineimg.svg" />
                  {/* Step 2 */}
                  <div
                    className={`stepinner
    ${currentStep === 2 ? "active-step" : ""}
    ${currentStep > 2 ? "completed-step" : ""}`}
                  >
                    <span
                      className={`stepline ${
                        currentStep > 2
                          ? "completed"
                          : currentStep === 2
                          ? "active"
                          : ""
                      }`}
                    >
                      {currentStep > 2 ? (
                        <img
                          src="\assets\bluetick.svg"
                          alt="img"
                          className="img-fluid imgblue"
                        />
                      ) : (
                        2
                      )}
                    </span>
                    <p
                      className={`steppara ${
                        currentStep >= 2 ? "whitepara" : "inactivepara"
                      }`}
                    >
                      Upload CSV
                    </p>
                  </div>
                  <img src="\assets\lineimg.svg" />
                  {/* Step 3 */}
                  <div
                    className={`stepinner
    ${currentStep === 3 ? "active-step" : ""}
    ${currentStep > 3 ? "completed-step" : ""}`}
                  >
                    <span
                      className={`stepline ${
                        currentStep > 3
                          ? "completed"
                          : currentStep === 3
                          ? "active"
                          : ""
                      }`}
                    >
                      {currentStep > 3 ? (
                        <img
                          src="\assets\bluetick.svg"
                          alt="img"
                          className="img-fluid imgblue"
                        />
                      ) : (
                        3
                      )}
                    </span>
                    <p
                      className={`steppara ${
                        currentStep >= 3 ? "whitepara" : "inactivepara"
                      }`}
                    >
                      Finalize{" "}
                    </p>
                  </div>
                </div>

                {/* Next and Back Buttons */}
                {currentStep === 1 && (
                  <>
                    <div className="wrapper">
                      <div className="parentinputsss">
                        <div className="innerinput">
                          <p>API Key</p>
                          <div className="innerparentinput">
                            <input type="text" placeholder="Enter API Key" />
                            <span>Paste</span>
                          </div>
                        </div>
                        <div className="innerinput">
                          <p>API Secret</p>
                          <div className="innerparentinput">
                            <input type="text" placeholder="Enter API Secret" />
                            <span>Paste</span>
                          </div>
                        </div>
                      </div>
                      <div className="countbox">
                        <div className="left">
                          <h3>Count as my portfolio</h3>
                          <h6>
                            Assets in this portfolio will be included in total
                            value
                          </h6>
                        </div>
                        <div className="right">
                          <div class="toggle-switch">
                            <input
                              class="toggle-input"
                              id="toggle"
                              type="checkbox"
                            />
                            <label class="toggle-label" for="toggle"></label>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bottom-btns">
                      {/* <button className="back-btn">Cancel</button> */}
                      <button
                        onClick={() => handleNextStep(2)}
                        className="continuebtnmain"
                      >
                        Continue
                      </button>
                    </div>
                  </>
                )}

                {currentStep === 2 && (
                  <>
                    <div className="wrapper">
                      <div className="imageupload">
                        <h2>Upload your CSV file(s)</h2>
                        <div className="uploadparent">
                          <label htmlFor="upload" className="upload-label">
                            {fileName ? (
                              <span>{fileName}</span> // ✅ yahan file ka naam dikhayega
                            ) : (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 18 18"
                                fill="none"
                              >
                                <path
                                  d="M9 2.25V11.25"
                                  stroke="#141519"
                                  strokeWidth="1.25"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M12.75 6L9 2.25L5.25 6"
                                  stroke="#141519"
                                  strokeWidth="1.25"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <path
                                  d="M15.75 11.25V14.25C15.75 14.6478 15.592 15.0294 15.3107 15.3107C15.0294 15.592 14.6478 15.75 14.25 15.75H3.75C3.35218 15.75 2.97064 15.592 2.68934 15.3107C2.40804 15.0294 2.25 14.6478 2.25 14.25V11.25"
                                  stroke="#141519"
                                  strokeWidth="1.25"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </label>

                          <h6>Upload .CSV</h6>
                          <p className="gray">
                            Drag & drop your file here or{" "}
                            <span>Click to select</span>
                          </p>

                          <input
                            type="file"
                            id="upload"
                            accept=".csv"
                            className="d-none"
                            onChange={(e) =>
                              setFileName(
                                e.target.files.length
                                  ? e.target.files[0].name
                                  : ""
                              )
                            }
                          />
                        </div>
                      </div>
                      <h2 className="suretext">
                        Not Sure? Download a Sample <span>CSV Template</span>
                      </h2>
                      <div className="progressbox">
                        <div className="parentprogress">
                          <div className="first">
                            <div className="left">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="28"
                                height="28"
                                viewBox="0 0 28 28"
                                fill="none"
                              >
                                <path
                                  d="M17.5003 2.33301H7.00033C6.38149 2.33301 5.78799 2.57884 5.35041 3.01643C4.91282 3.45401 4.66699 4.0475 4.66699 4.66634V23.333C4.66699 23.9518 4.91282 24.5453 5.35041 24.9829C5.78799 25.4205 6.38149 25.6663 7.00033 25.6663H21.0003C21.6192 25.6663 22.2127 25.4205 22.6502 24.9829C23.0878 24.5453 23.3337 23.9518 23.3337 23.333V8.16634L17.5003 2.33301Z"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M16.333 2.33301V6.99967C16.333 7.61851 16.5788 8.21201 17.0164 8.64959C17.454 9.08718 18.0475 9.33301 18.6663 9.33301H23.333"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M9.33301 15.167H11.6663"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M16.333 15.167H18.6663"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M9.33301 19.833H11.6663"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                                <path
                                  d="M16.333 19.833H18.6663"
                                  stroke="#0070C5"
                                  stroke-width="1.25"
                                  stroke-linecap="round"
                                  stroke-linejoin="round"
                                />
                              </svg>
                            </div>
                            <div className="right">
                              <div className="cardprogress">
                                <div className="cardprogressheadings">
                                  <p className="para">CSV-FIle.CSV</p>
                                </div>
                                <ProgressBar now={30} />
                              </div>
                            </div>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                          >
                            <path
                              d="M18 6L6 18"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                            <path
                              d="M6 6L18 18"
                              stroke="#EA3943"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>

                    <div className="bottom-btns">
                      {/* <button
                        className="backbtnbtn"
                        onClick={handlePreviousStep}
                      >
                        Back
                      </button> */}
                      <button
                        onClick={() => handleNextStep(3)}
                        className="continuebtn"
                      >
                        Continue
                      </button>
                    </div>
                  </>
                )}
                {currentStep === 3 && (
                  <>
                    <div className="wrapper">
                      <h2 className="upperhead">Configure Fields</h2>
                      <h6 className="formate">Date Format</h6>
                      <div className="calanderbox" ref={dropdownRef}>
                        <p>dd-MM-yyyy HH:mm:ss</p>
                        <span
                          className={`calendarpsan ${isOpen ? "active" : ""}`}
                          onClick={() => setIsOpen(!isOpen)}
                        >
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
                              strokeWidth="1.25"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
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
                          </div>
                        )}
                      </div>
                      <div className="lastbox">
                        <div className="upperheading">
                          <h2>TCB Fields</h2>
                          <h2>CSV Fields</h2>
                        </div>
                        <div className="mainparentlastbox">
                          <div className="innermainnn">
                            <div className="left">
                              <p className="para">Coin Symbol*</p>
                            </div>
                            <div className="right">
                              <div className="maindrop">
                                <Dropdown>
                                  <Dropdown.Toggle id="dropdown-basic">
                                    Symbol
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
                                    <Dropdown.Item href="#/action-1">
                                      Action
                                    </Dropdown.Item>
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
                          <div className="innermainnn">
                            <div className="left">
                              <p className="para">Type*</p>
                            </div>
                            <div className="right">
                              <div className="maindrop">
                                <Dropdown>
                                  <Dropdown.Toggle id="dropdown-basic">
                                    Transaction Type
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
                                    <Dropdown.Item href="#/action-1">
                                      Action
                                    </Dropdown.Item>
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
                          <div className="innermainnn">
                            <div className="left">
                              <p className="para">Amount*</p>
                            </div>
                            <div className="right">
                              <div className="maindrop">
                                <Dropdown>
                                  <Dropdown.Toggle id="dropdown-basic">
                                    Amount*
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
                                    <Dropdown.Item href="#/action-1">
                                      Action
                                    </Dropdown.Item>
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
                          <div className="innermainnn">
                            <div className="left">
                              <p className="para forborder">Date*</p>
                            </div>
                            <div className="right">
                              <div className="maindrop">
                                <Dropdown>
                                  <Dropdown.Toggle
                                    className="forborder"
                                    id="dropdown-basic"
                                  >
                                    Transaction Date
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
                                    <Dropdown.Item href="#/action-1">
                                      Action
                                    </Dropdown.Item>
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
                        </div>
                        <button className="lastbutton">
                          Optional Fields
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="13"
                            height="12"
                            viewBox="0 0 13 12"
                            fill="none"
                          >
                            <path
                              d="M3.5 4.5L6.5 7.5L9.5 4.5"
                              stroke="#141519"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="flex-bottom-btn">
                      <div className="bottom-btns">
                        <button
                          className="backbtnbtn"
                          onClick={handlePreviousStep}
                        >
                          Back
                        </button>
                        <button className="continuebtn">Finalize</button>
                      </div>
                    </div>
                  </>
                )}
                {currentStep === 4 && (
                  <>
                    {/* <div className="wrappermain">
                      <div className="textformobile">
                        <div className="parentmbl d-none">
                          <div className="parent">
                            <h6>Finalize</h6>
                            <button>3/5</button>
                          </div>
                        </div>
                      </div>
                      <div className="mainboxmain">
                        <img
                          src="\assets\blurimage.png"
                          alt="img"
                          className="img-fluid blurimg"
                        />
                        <div className="midcontant">
                          <span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_88_802)">
                                <path
                                  d="M14.9089 13.9273V6.07279C14.9089 5.53054 14.4694 5.09098 13.9271 5.09098H13.8777C13.6173 5.09098 13.3677 5.19451 13.1836 5.3786L5.37836 13.1838C5.19426 13.3679 5.09073 13.6176 5.09073 13.878V19.8182H0.181641V13.878C0.181651 12.3156 0.802263 10.8172 1.90701 9.71244L9.7122 1.90726C10.8169 0.802507 12.3153 0.181895 13.8777 0.181885H13.9271C17.1805 0.181885 19.818 2.81933 19.818 6.07279V13.9273C19.818 17.1808 17.1805 19.8182 13.9271 19.8182H7.05437V14.9092H13.9271C14.4694 14.9092 14.9089 14.4696 14.9089 13.9273ZM0.181641 0.181885H8.5271L3.618 5.09098H0.181641V0.181885Z"
                                  fill="white"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_88_802">
                                  <rect
                                    width="19.6364"
                                    height="19.6364"
                                    fill="white"
                                    transform="translate(0.181641 0.181885)"
                                  />
                                </clipPath>
                              </defs>
                            </svg>
                          </span>
                          <h4>The Oasis Farm</h4>
                        </div>
                      </div>
                      <div className="communitybox">
                        <h2>The Future of Yield Farming</h2>
                        <p>
                          An official farm for The Oasis Farm. All Child Pools
                          on this page are governed by the rules of this Root
                          Pool.
                        </p>
                        <div className="fourbtns">
                          <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M11 6C11 8.7614 8.7614 11 6 11C3.23857 11 1 8.7614 1 6C1 3.23857 3.23857 1 6 1C8.7614 1 11 3.23857 11 6ZM5.5 2.13983C5.2159 2.29815 4.92744 2.59622 4.66931 3.06084C4.51797 3.33326 4.38605 3.64939 4.28027 4H5.5V2.13983ZM3.72227 2.71142C3.52455 3.09506 3.36262 3.52948 3.24255 4H2.53513C2.83138 3.48787 3.23792 3.04752 3.72227 2.71142ZM3.05825 5H2.12602C2.04375 5.3196 2 5.6547 2 6C2 6.3453 2.04375 6.6804 2.12601 7H3.05825C3.01993 6.6759 3 6.3413 3 6C3 5.6587 3.01993 5.3241 3.05825 5ZM3.24255 8H2.53513C2.83138 8.51215 3.23792 8.9525 3.72227 9.2886C3.52455 8.90495 3.36262 8.4705 3.24255 8ZM4.28027 8H5.5V9.86015C5.2159 9.70185 4.92744 9.4038 4.66931 8.93915C4.51797 8.66675 4.38605 8.3506 4.28027 8ZM5.5 7H4.06617C4.02315 6.6815 4 6.3467 4 6C4 5.6533 4.02315 5.3185 4.06617 5H5.5V7ZM6.5 8V9.86015C6.7841 9.70185 7.07255 9.4038 7.3307 8.93915C7.48205 8.66675 7.61395 8.3506 7.71975 8H6.5ZM7.93385 7H6.5V5H7.93385C7.97685 5.3185 8 5.6533 8 6C8 6.3467 7.97685 6.6815 7.93385 7ZM8.75745 8C8.6374 8.4705 8.47545 8.90495 8.27775 9.2886C8.7621 8.9525 9.1686 8.51215 9.46485 8H8.75745ZM9.874 7H8.94175C8.98005 6.6759 9 6.3413 9 6C9 5.6587 8.98005 5.3241 8.94175 5H9.874C9.95625 5.3196 10 5.6547 10 6C10 6.3453 9.95625 6.6804 9.874 7ZM8.75745 4H9.46485C9.1686 3.48787 8.7621 3.04752 8.27775 2.71142C8.47545 3.09506 8.6374 3.52948 8.75745 4ZM6.5 4H7.71975C7.61395 3.64939 7.48205 3.33326 7.3307 3.06084C7.07255 2.59622 6.7841 2.29815 6.5 2.13983V4Z"
                                fill="white"
                              />
                            </svg>
                            www.oasisdefi.io
                          </button>
                          <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_81_3350)">
                                <path
                                  d="M8.95803 0.856934H10.5352L7.08949 5.21386L11.1431 11.1426H7.96918L5.48321 7.54688L2.6387 11.1426H1.06053L4.7461 6.48244L0.857422 0.856934H4.11196L6.35906 4.14363L8.95803 0.856934ZM8.40447 10.0983H9.27843L3.63709 1.84647H2.69925L8.40447 10.0983Z"
                                  fill="white"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_81_3350">
                                  <rect width="12" height="12" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            /OasisDeFi
                          </button>
                          <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_81_3354)">
                                <path
                                  d="M6.00028 4.35408C6.90918 4.35408 7.64599 5.09089 7.64599 5.99979C7.64599 6.90869 6.90918 7.6455 6.00028 7.6455C5.09138 7.6455 4.35456 6.90869 4.35456 5.99979C4.35456 5.09089 5.09138 4.35408 6.00028 4.35408Z"
                                  fill="white"
                                />
                                <path
                                  fill-rule="evenodd"
                                  clip-rule="evenodd"
                                  d="M8.26314 0.856934C9.02669 0.857798 9.75872 1.16152 10.2986 1.70144C10.8386 2.24135 11.1423 2.97338 11.1431 3.73693V8.26265C11.1423 9.02621 10.8386 9.75823 10.2986 10.2981C9.75872 10.8381 9.02669 11.1418 8.26314 11.1426H3.73742C2.97386 11.1418 2.24184 10.8381 1.70193 10.2981C1.16201 9.75823 0.858287 9.02621 0.857422 8.26265V3.73693C0.858287 2.97338 1.16201 2.24135 1.70193 1.70144C2.24184 1.16152 2.97386 0.857798 3.73742 0.856934H8.26314ZM6.94498 3.7191C6.49391 3.53226 5.99754 3.48338 5.51869 3.57863C5.03983 3.67388 4.59996 3.909 4.25472 4.25423C3.90949 4.59947 3.67437 5.03934 3.57912 5.5182C3.48387 5.99705 3.53275 6.49342 3.71959 6.94449C3.90643 7.39556 4.22288 7.78106 4.62883 8.05231C5.03479 8.32356 5.51204 8.46836 6.00028 8.46836C6.65476 8.46762 7.2822 8.20728 7.74498 7.74449C8.20777 7.28171 8.46811 6.65427 8.46885 5.99979C8.46885 5.51156 8.32405 5.0343 8.0528 4.62835C7.78155 4.22239 7.39605 3.90595 6.94498 3.7191ZM8.91071 2.75532C8.79796 2.70862 8.67388 2.69641 8.55418 2.72021C8.43447 2.74403 8.32448 2.80281 8.23818 2.88912C8.15187 2.97542 8.09309 3.08541 8.06927 3.20512C8.04547 3.32482 8.05768 3.4489 8.10438 3.56165C8.15109 3.67442 8.23021 3.77082 8.33169 3.83864C8.43318 3.90645 8.55251 3.94265 8.67456 3.94265C8.83824 3.94265 8.99522 3.87763 9.11095 3.76189C9.22669 3.64616 9.29171 3.48918 9.29171 3.32551C9.29171 3.20345 9.25551 3.08412 9.1877 2.98263C9.11988 2.88115 9.02348 2.80203 8.91071 2.75532Z"
                                  fill="white"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_81_3354">
                                  <rect width="12" height="12" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            /oasis.stake
                          </button>
                          <button>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                            >
                              <path
                                d="M3.88817 1.71436C3.48171 1.71436 2.25628 2.19409 2.03643 2.28997C1.81658 2.38584 1.57255 2.68513 1.29566 3.17908C1.01838 3.67304 0.795889 4.25047 0.434379 5.09985C0.0732474 5.94923 -0.0109915 7.58675 0.00109663 8.08654C0.0131847 8.58633 0.0724919 8.97675 0.603235 9.27239C1.1336 9.56767 1.60277 9.8768 2.09649 10.0627C2.59059 10.2486 2.92755 10.3824 3.15647 10.1965C3.38538 10.0106 3.53611 9.68505 3.53611 9.68505C3.53611 9.68505 3.75294 9.39451 3.34345 9.22026C2.93397 9.04565 2.72923 8.92353 2.74698 8.74344C2.76511 8.56336 2.79496 8.46457 2.89733 8.4879C2.9997 8.51123 3.24108 8.92936 4.16847 9.12111C5.09585 9.31286 5.99981 9.28406 5.99981 9.28406C5.99981 9.28406 6.90415 9.31322 7.83153 9.12111C8.75892 8.92936 8.99992 8.51123 9.10229 8.4879C9.20467 8.46457 9.23451 8.56336 9.25264 8.74308C9.27077 8.92353 9.06603 9.04565 8.65655 9.22026C8.24706 9.39451 8.46389 9.68505 8.46389 9.68505C8.46389 9.68505 8.61462 10.0102 8.84353 10.1965C9.07207 10.3824 9.40941 10.2486 9.90313 10.0627C10.3969 9.8768 10.8664 9.56804 11.3968 9.27239C11.9275 8.97675 11.9868 8.58633 11.9989 8.08654C12.011 7.58712 11.9268 5.94923 11.5652 5.09985C11.2041 4.25047 10.9812 3.67304 10.704 3.17908C10.4275 2.68513 10.183 2.38584 9.96357 2.2896C9.74372 2.19409 8.51791 1.71436 8.11145 1.71436C7.70499 1.71436 7.58486 1.98776 7.58486 1.98776L7.4432 2.28997C7.4432 2.28997 6.49127 2.11535 6.00623 2.11499C5.5212 2.11499 4.5568 2.28997 4.5568 2.28997L4.41514 1.9874C4.41514 1.9874 4.29501 1.71436 3.88817 1.71436ZM3.93237 5.34081H3.94748C4.54017 5.34081 5.0203 5.84133 5.0203 6.4585C5.0203 7.07603 4.54017 7.57618 3.94748 7.57618C3.35479 7.57618 2.87466 7.07603 2.87466 6.4585C2.87428 5.84716 3.34572 5.3492 3.93237 5.34081ZM8.05252 5.34081H8.06763C8.65428 5.3492 9.12534 5.84753 9.12534 6.4585C9.12534 7.07603 8.64522 7.57618 8.05252 7.57618C7.45945 7.57618 6.9797 7.07603 6.9797 6.4585C6.9797 5.84133 7.45945 5.34081 8.05252 5.34081Z"
                                fill="white"
                              />
                            </svg>
                            /joinoasis
                          </button>
                        </div>
                      </div>
                      <div className="tokenbox">
                        <div className="parenttoken">
                          <div className="left">
                            <h2>Reward Token</h2>
                          </div>
                          <div className="right">
                            <p>0xa1b2c3d...DEF01</p>
                            <button>
                              <img
                                src="\assets\img.png"
                                alt="img"
                                className="img-fluid"
                              />
                              OASIS
                            </button>
                          </div>
                        </div>
                        <div className="parenttoken">
                          <div className="left">
                            <h2>Total Rewards</h2>
                          </div>
                          <div className="right">
                            <p>50,000,000</p>
                            <img
                              src="\assets\img.png"
                              alt="img"
                              className="img-fluid"
                            />
                          </div>
                        </div>
                        <div className="parenttoken">
                          <div className="left">
                            <h2>Pool End Date & Time</h2>
                          </div>
                          <div className="right">
                            <p>23 September, 2025 12:00 AM</p>
                          </div>
                        </div>
                        <div className="parenttoken">
                          <div className="left">
                            <h2>Token Staking</h2>
                          </div>
                          <div className="right">
                            <p>1,000,000</p>
                            <img
                              src="\assets\img.png"
                              alt="img"
                              className="img-fluid"
                            />
                          </div>
                        </div>
                      </div>
                      <div className="feebox">
                        <p className="gaspara">Gas Fees</p>
                        <h2>$8.522 (0.01 ETH)</h2>
                      </div>
                      <div className="yellowbox">
                        <p>
                          You are creating a Root Pool distributing [X tokens]
                          over [Y days]. This cannot be changed later.
                        </p>
                      </div>
                    </div> */}

                    <div className="bottom-btns">
                      <button
                        className="backbtnbtn"
                        onClick={handlePreviousStep}
                      >
                        Back
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* <div className="lastbutton">
            <button>Create Connection</button>
          </div> */}
        </Modal.Body>
      </Modal>

      {/* coonect your wallet */}
      <Modal className="addtrans" show={show6} onHide={handleClose6} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {" "}
            Connect to Wallet
            <span className="text_class_modal">
              Securely sync assets from your EVM wallet account.
            </span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="searchbox">
            <input type="text" placeholder="Search EVM Wallet" />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M9.57527 9.57576L11.6663 11.6668L9.57527 9.57576ZM10.8179 6.5759C10.8179 8.91892 8.91849 10.8183 6.57548 10.8183C4.23241 10.8183 2.33301 8.91892 2.33301 6.5759C2.33301 4.23289 4.23241 2.3335 6.57548 2.3335C8.91849 2.3335 10.8179 4.23289 10.8179 6.5759Z"
                stroke="#141519"
                stroke-width="1.33333"
                stroke-miterlimit="10"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <div className="parentcoins">
            <div
              className="innercoin "
              onClick={() => {
                handleShow4();
                handleClose6();
              }}
            >
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\metamask.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">MetaMask</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\trustvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Trust Wallet</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\cbw.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Coinbase Wallet </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\umknowvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Phantom</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div
              className="innercoin "
              onClick={() => {
                handleShow4();
                handleClose6();
              }}
            >
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\metamask.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">MetaMask</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\trustvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Trust Wallet</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\cbw.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Coinbase Wallet </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\umknowvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Phantom</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div
              className="innercoin "
              onClick={() => {
                handleShow4();
                handleClose6();
              }}
            >
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\metamask.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">MetaMask</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.3335L14.6667 8.00016L12 10.6668"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\trustvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Trust Wallet</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\cbw.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Coinbase Wallet </p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
            <div className="innercoin">
              <div className="left">
                <div className="token_img_modal">
                  <img
                    src="\assets\coindetail\umknowvalute.svg"
                    alt="img"
                    className="img_token"
                  />
                </div>
                <p className="para">Phantom</p>
              </div>
              <div className="right">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M12 5.33301L14.6667 7.99967L12 10.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M1.33301 8H14.6663"
                    stroke="#616161"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
          {/* <div className="lastbutton">
            <button>Create Connection</button>
          </div> */}
        </Modal.Body>
      </Modal>

      <Modal className="wallet" show={show4} onHide={handleClose4} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            Connect to Metamask
            <span>Securely sync assets from your Metamaskk account.</span>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="uppercontent">
            <div className="metabox">
              <div className="metacontent">
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="17"
                    viewBox="0 0 18 17"
                    fill="none"
                  >
                    <g clip-path="url(#clip0_624_23366)">
                      <path
                        d="M16.3588 15.921L12.7101 14.8566L9.95861 16.4682L8.03877 16.4673L5.28559 14.8566L1.63859 15.921L0.529297 12.2516L1.63871 8.17921L0.529297 4.73614L1.63871 0.46875L7.33738 3.80463H10.66L16.3588 0.46875L17.4682 4.73614L16.3588 8.17921L17.4682 12.2516L16.3588 15.921Z"
                        fill="#FF5C16"
                      />
                      <path
                        d="M1.63965 0.46875L7.33845 3.80696L7.11189 6.09794L1.63965 0.46875ZM5.28677 12.2531L7.79419 14.1246L5.28677 14.8565V12.2531ZM7.59376 9.15912L7.11189 6.09958L4.02716 8.18014L4.02549 8.17932V8.18084L4.03504 10.3224L5.28594 9.15923L7.59376 9.15912ZM16.359 0.46875L10.6602 3.80696L10.8861 6.09794L16.359 0.46875ZM12.712 12.2531L10.2045 14.1246L12.712 14.8565V12.2531ZM13.9725 8.18073V8.17921L13.9718 8.18003L10.8869 6.09958L10.405 9.15912H12.7119L13.9636 10.3222L13.9725 8.18073Z"
                        fill="#FF5C16"
                      />
                      <path
                        d="M5.28571 14.8544L1.63871 15.9188L0.529297 12.2511H5.28571V14.8544ZM7.59269 9.15625L8.28931 13.5795L7.32378 11.12L4.03326 10.3201L5.28488 9.15637L7.59269 9.15625ZM12.7117 14.8544L16.3588 15.9188L17.4682 12.251H12.7117C12.7117 12.2511 12.7117 14.8544 12.7117 14.8544ZM10.4048 9.15625L9.70819 13.5795L10.6736 11.12L13.9644 10.3201L12.7119 9.15637L10.4048 9.15625Z"
                        fill="#E34807"
                      />
                      <path
                        d="M0.529297 12.2507L1.63871 8.17829H4.02443L4.03314 10.3206L7.32402 11.1205L8.28943 13.5798L7.79312 14.1213L5.28571 12.2499H0.529297V12.2507ZM17.4682 12.2507L16.3588 8.17829H13.973L13.9642 10.3206L10.6736 11.1205L9.70807 13.5798L10.2043 14.1213L12.7118 12.2499H17.4682V12.2507ZM10.66 3.80371H7.33738L7.11178 6.09469L8.28955 13.5773H9.70819L10.8867 6.09469L10.66 3.80371Z"
                        fill="#FF8D5D"
                      />
                      <path
                        d="M1.63871 0.46875L0.529297 4.73614L1.63871 8.17921H4.02443L7.11082 6.09805L1.63871 0.46875ZM6.90323 10.0467H5.82246L5.23405 10.6119L7.32474 11.1196L6.90323 10.0459V10.0467ZM16.3588 0.46875L17.4682 4.73614L16.3588 8.17921H13.973L10.8867 6.09805L16.3588 0.46875ZM11.0958 10.0467H12.1781L12.7666 10.6126L10.6735 11.1214L11.0958 10.0459V10.0467ZM9.95778 15.0084L10.2044 14.1239L9.70807 13.5823H8.28836L7.79217 14.1239L8.03865 15.0084"
                        fill="#661800"
                      />
                      <path
                        d="M9.95795 15.0088V16.4694H8.03906V15.0088H9.95795Z"
                        fill="#C0C4CD"
                      />
                      <path
                        d="M5.28613 14.8569L8.04003 16.47V15.0094L7.79343 14.125L5.28613 14.8569ZM12.7114 14.8569L9.95736 16.47V15.0094L10.204 14.125L12.7114 14.8569Z"
                        fill="#E7EBF6"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_624_23366">
                        <rect
                          width="16.9412"
                          height="16"
                          fill="white"
                          transform="translate(0.529297 0.46875)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </span>
                <p>Connect MetaMask Extension.</p>
                <button>Connect</button>
              </div>
            </div>
            <div className="countbox">
              <div className="left">
                <h3>Count as my portfolio</h3>
                <h6>
                  Assets in this portfolio will be included in total value
                </h6>
              </div>
              <div className="right">
                <div class="toggle-switch">
                  <input class="toggle-input" id="toggle" type="checkbox" />
                  <label class="toggle-label" for="toggle"></label>
                </div>
              </div>
            </div>
          </div>
          <div className="lastbutton">
            <button>Create Connection</button>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default Createportfoliobanner;
