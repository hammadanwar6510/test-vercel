import React, { useState } from "react";

import Assetsportfolio from "../assetsportfolio/Assetsportfolio";
import Portfoliotransaction from "../portfoliotransaction/Portfoliotransaction";
import Profilewalletdata from "../profilevalutedata/Profilewalletdata";
import Nft from "@/components/walletanalysis/nft/Nft";
import { Offcanvas } from "react-bootstrap";
import Othersportfolio from "../othersportfolio/Othersportfolio";
const portfolios = [
  {
    id: 1,
    title: "Manual-Portfolio",
    value: "$2,990,671.66",
    img: "/assets/myportfolio/portfolio_img.svg",
  },
  {
    id: 2,
    title: "Wallet-Portfolio",
    value: "$543,443.32",
    img: "/assets/myportfolio/portfolio_img2.svg",
  },
];
const portfolioss = [
  {
    id: 3,
    title: "Manual-Portfolio",
    value: "$2,990,671.66",
    img: "/assets/myportfolio/portfolio_img.svg",
  },
  {
    id: 4,
    title: "Wallet-Portfolio",
    value: "$543,443.32",
    img: "/assets/myportfolio/portfolio_img2.svg",
  },
];
const Portfliostats = () => {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [activeId, setActiveId] = useState(1);
  const activePortfolio = portfolios.find((p) => p.id === activeId);
  return (
    <>
      <section className="myportfolio_section">
        <div className="myportfolio_container">
          <div className="myportfolio_lefttabs">
            <div className="myportfolio_header">
              <h3 className="myportfolio_title">My Portfolio</h3>
              <a href="#" className="myportfolio_morebtn">
                <svg
                  className="myportfolio_moreicon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M7.00033 7.58332C7.32249 7.58332 7.58366 7.32216 7.58366 6.99999C7.58366 6.67782 7.32249 6.41666 7.00033 6.41666C6.67816 6.41666 6.41699 6.67782 6.41699 6.99999C6.41699 7.32216 6.67816 7.58332 7.00033 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.0833 7.58332C11.4055 7.58332 11.6667 7.32216 11.6667 6.99999C11.6667 6.67782 11.4055 6.41666 11.0833 6.41666C10.7612 6.41666 10.5 6.67782 10.5 6.99999C10.5 7.32216 10.7612 7.58332 11.0833 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.91634 7.58332C3.23851 7.58332 3.49967 7.32216 3.49967 6.99999C3.49967 6.67782 3.23851 6.41666 2.91634 6.41666C2.59418 6.41666 2.33301 6.67782 2.33301 6.99999C2.33301 7.32216 2.59418 7.58332 2.91634 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            {portfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className={`myportfolio_card ${
                  activeId === portfolio.id ? "active" : ""
                }`}
                onClick={() => setActiveId(portfolio.id)}
              >
                <div className="myportfolio_cardimg">
                  <img src={portfolio.img} alt="" className="myportfolio_img" />
                </div>
                <div className="myportfolio_cardcontent">
                  <h4 className="myportfolio_cardtitle">{portfolio.title}</h4>
                  <p className="myportfolio_cardvalue">{portfolio.value}</p>
                </div>
              </div>
            ))}
            <div className="myportfolio_header">
              <h3 className="myportfolio_title">Others’ portfolio</h3>
              <a href="#" className="myportfolio_morebtn">
                <svg
                  className="myportfolio_moreicon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M7.00033 7.58332C7.32249 7.58332 7.58366 7.32216 7.58366 6.99999C7.58366 6.67782 7.32249 6.41666 7.00033 6.41666C6.67816 6.41666 6.41699 6.67782 6.41699 6.99999C6.41699 7.32216 6.67816 7.58332 7.00033 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.0833 7.58332C11.4055 7.58332 11.6667 7.32216 11.6667 6.99999C11.6667 6.67782 11.4055 6.41666 11.0833 6.41666C10.7612 6.41666 10.5 6.67782 10.5 6.99999C10.5 7.32216 10.7612 7.58332 11.0833 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.91634 7.58332C3.23851 7.58332 3.49967 7.32216 3.49967 6.99999C3.49967 6.67782 3.23851 6.41666 2.91634 6.41666C2.59418 6.41666 2.33301 6.67782 2.33301 6.99999C2.33301 7.32216 2.59418 7.58332 2.91634 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            {portfolioss.map((portfolioss) => (
              <div
                key={portfolioss.id}
                className={`myportfolio_card ${
                  activeId === portfolioss.id ? "active" : ""
                }`}
                onClick={() => setActiveId(portfolioss.id)}
              >
                <div className="myportfolio_cardimg">
                  <img
                    src={portfolioss.img}
                    alt=""
                    className="myportfolio_img"
                  />
                </div>
                <div className="myportfolio_cardcontent">
                  <h4 className="myportfolio_cardtitle">{portfolioss.title}</h4>
                  <p className="myportfolio_cardvalue">{portfolioss.value}</p>
                </div>
              </div>
            ))}
            {/* Create button */}
            <div className="myportfolio_header_button ">
              <button className="button_create_flow">Create Portfolio</button>
            </div>
          </div>
          <div className="category_display">
            <div className="categories_top">
              <h3 className="categoriesheading">Categories</h3>
              <svg
                onClick={handleShow}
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
            </div>
          </div>
          <div className="myportfolio_right">
            {activeId === 1 && (
              <div className="myportfolio_right">
                <Profilewalletdata />
                <Assetsportfolio />
                <Portfoliotransaction />
              </div>
            )}
            {activeId === 2 && (
              <div className="myportfolio_right">
                <Profilewalletdata />
                <Assetsportfolio />
                <Portfoliotransaction />
              </div>
            )}

            {activeId === 3 && (
              <div className="myportfolio_right">
                <Othersportfolio />
                <Assetsportfolio />
                <Nft />
                <Portfoliotransaction />
              </div>
            )}
            {activeId === 4 && (
              <div className="myportfolio_right">
                <Profilewalletdata />
                <Portfoliotransaction />
              </div>
            )}
          </div>
        </div>
      </section>

      <Offcanvas
        className="categories__offcanvas"
        placement="top"
        show={show}
        onHide={handleClose}
      >
        <Offcanvas.Header closeButton>
          <h3 className="categoriesheading">Categories</h3>
          <svg
            onClick={handleClose}
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
          >
            <path
              d="M15 5L5 15"
              stroke="black"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5 5L15 15"
              stroke="black"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <div className="myportfolio_lefttabs_offcanvas">
            <div className="myportfolio_header">
              <h3 className="myportfolio_title">My Portfolio</h3>
              <a href="#" className="myportfolio_morebtn">
                <svg
                  className="myportfolio_moreicon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M7.00033 7.58332C7.32249 7.58332 7.58366 7.32216 7.58366 6.99999C7.58366 6.67782 7.32249 6.41666 7.00033 6.41666C6.67816 6.41666 6.41699 6.67782 6.41699 6.99999C6.41699 7.32216 6.67816 7.58332 7.00033 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.0833 7.58332C11.4055 7.58332 11.6667 7.32216 11.6667 6.99999C11.6667 6.67782 11.4055 6.41666 11.0833 6.41666C10.7612 6.41666 10.5 6.67782 10.5 6.99999C10.5 7.32216 10.7612 7.58332 11.0833 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.91634 7.58332C3.23851 7.58332 3.49967 7.32216 3.49967 6.99999C3.49967 6.67782 3.23851 6.41666 2.91634 6.41666C2.59418 6.41666 2.33301 6.67782 2.33301 6.99999C2.33301 7.32216 2.59418 7.58332 2.91634 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            {portfolios.map((portfolio) => (
              <div
                key={portfolio.id}
                className={`myportfolio_card ${
                  activeId === portfolio.id ? "active" : ""
                }`}
                onClick={() => {
                  setActiveId(portfolio.id);
                  setShow(false);
                }}
              >
                <div className="myportfolio_cardimg">
                  <img src={portfolio.img} alt="" className="myportfolio_img" />
                </div>
                <div className="myportfolio_cardcontent">
                  <h4 className="myportfolio_cardtitle">{portfolio.title}</h4>
                  <p className="myportfolio_cardvalue">{portfolio.value}</p>
                </div>
              </div>
            ))}
            <div className="myportfolio_header">
              <h3 className="myportfolio_title">Others’ portfolio</h3>
              <a href="#" className="myportfolio_morebtn">
                <svg
                  className="myportfolio_moreicon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M7.00033 7.58332C7.32249 7.58332 7.58366 7.32216 7.58366 6.99999C7.58366 6.67782 7.32249 6.41666 7.00033 6.41666C6.67816 6.41666 6.41699 6.67782 6.41699 6.99999C6.41699 7.32216 6.67816 7.58332 7.00033 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M11.0833 7.58332C11.4055 7.58332 11.6667 7.32216 11.6667 6.99999C11.6667 6.67782 11.4055 6.41666 11.0833 6.41666C10.7612 6.41666 10.5 6.67782 10.5 6.99999C10.5 7.32216 10.7612 7.58332 11.0833 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M2.91634 7.58332C3.23851 7.58332 3.49967 7.32216 3.49967 6.99999C3.49967 6.67782 3.23851 6.41666 2.91634 6.41666C2.59418 6.41666 2.33301 6.67782 2.33301 6.99999C2.33301 7.32216 2.59418 7.58332 2.91634 7.58332Z"
                    stroke="#888888"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </div>
            {portfolioss.map((portfolioss) => (
              <div
                key={portfolioss.id}
                className={`myportfolio_card ${
                  activeId === portfolioss.id ? "active" : ""
                }`}
                onClick={() => {
                  setShow(portfolioss.id);
                  false; // close offcanvas
                }}
              >
                <div className="myportfolio_cardimg">
                  <img
                    src={portfolioss.img}
                    alt=""
                    className="myportfolio_img"
                  />
                </div>
                <div className="myportfolio_cardcontent">
                  <h4 className="myportfolio_cardtitle">{portfolioss.title}</h4>
                  <p className="myportfolio_cardvalue">{portfolioss.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Portfliostats;
