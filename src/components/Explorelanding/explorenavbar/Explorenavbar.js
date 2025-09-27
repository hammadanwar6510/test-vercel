import NotificationOffcanvas from "@/components/notificationoffcanvas/NotificationOffcanvas";
import ProfileOffcanvas from "@/components/profileoffcanvas/ProfileOffcanvas";
import Link from "next/link";
import React, { useState } from "react";
import Dropdown from "react-bootstrap/Dropdown";
const Explorenavbar = () => {
  const [showNoti, setShowNoti] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const handleClose = () => setShow(false);
  const handleShowNoti = () => setShowNoti(true);
  const handleShowProfile = () => setShowProfile(true);
  return (
    <>
      <section className="explore_navbar_landing">
        <div className="desktop_nav">
          <div className="navbar_prnt">
            <div className="navleft_cnt">
              <a href="/">
                <img
                  src="\assets\logo.png"
                  alt=""
                  className="logosite img-fluid"
                />
              </a>
              <Link className="nav_links" href="/explore">
                Explore
              </Link>
              <Dropdown className="dropdownnav">
                <Dropdown.Toggle
                  className="tooggle_btn_nav"
                  variant="success"
                  id="dropdown-basic"
                >
                  <div className="togglebtn">
                    Compare{" "}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="11"
                      viewBox="0 0 10 11"
                      fill="none"
                    >
                      <path
                        d="M2.5 4.25L5 6.75L7.5 4.25"
                        stroke="#141519"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </Dropdown.Toggle>

                <Dropdown.Menu className="drop_body">
                  <Dropdown.Item href="#/action-2">
                    Price Change (24H)
                  </Dropdown.Item>
                  <Dropdown.Item href="#/action-3">
                    Market Cap Change
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
              <a className="nav_links" href="/whalealert">
                Whale Alerts
              </a>
              <a className="nav_links" href="articles">
                Articles
              </a>
              <a className="nav_links" href="/events">
                Events
              </a>
              <a className="nav_links" href="/cryptocurrency">
                Converter
              </a>
            </div>
            <div className="navright_cnt">
              <Link className="nav_links_right" href="/myportfolio">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="15"
                  viewBox="0 0 14 15"
                  fill="none"
                >
                  <path
                    d="M12.2501 7.50001C12.5721 7.50001 12.8363 7.2381 12.8043 6.91785C12.6698 5.57861 12.0763 4.32709 11.1245 3.37545C10.1726 2.42381 8.92094 1.83062 7.58168 1.69643C7.26085 1.66435 6.99951 1.9286 6.99951 2.2506V6.91726C6.99951 7.07197 7.06097 7.22035 7.17037 7.32974C7.27976 7.43914 7.42814 7.5006 7.58285 7.5006L12.2501 7.50001Z"
                    stroke="#434447"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M12.3726 9.76918C12.0015 10.6468 11.421 11.4201 10.682 12.0216C9.94297 12.6231 9.06786 13.0343 8.13316 13.2195C7.19847 13.4046 6.23265 13.3579 5.32016 13.0836C4.40766 12.8092 3.57627 12.3155 2.89867 11.6456C2.22106 10.9757 1.71788 10.15 1.43311 9.24065C1.14834 8.33135 1.09065 7.36613 1.26509 6.42938C1.43953 5.49264 1.84078 4.61288 2.43377 3.86703C3.02675 3.12118 3.79342 2.53195 4.66674 2.15085"
                    stroke="#434447"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                My Portfolio
              </Link>
              <div className="line_middle"></div>
              <a className="nav_links_right" href="#">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="17"
                  viewBox="0 0 16 17"
                  fill="none"
                >
                  <path
                    d="M7.68323 2.03C7.71245 1.97097 7.75758 1.92129 7.81353 1.88655C7.86949 1.85181 7.93404 1.8334 7.9999 1.8334C8.06576 1.8334 8.13031 1.85181 8.18626 1.88655C8.24222 1.92129 8.28735 1.97097 8.31656 2.03L9.85656 5.14933C9.95802 5.35465 10.1078 5.53227 10.293 5.66697C10.4782 5.80167 10.6933 5.88941 10.9199 5.92267L14.3639 6.42667C14.4292 6.43612 14.4905 6.46365 14.5409 6.50613C14.5913 6.54862 14.6289 6.60437 14.6492 6.66707C14.6696 6.72978 14.6721 6.79694 14.6563 6.86096C14.6405 6.92498 14.6071 6.9833 14.5599 7.02933L12.0692 9.45467C11.905 9.61474 11.7821 9.81232 11.7111 10.0304C11.6402 10.2485 11.6233 10.4806 11.6619 10.7067L12.2499 14.1333C12.2614 14.1986 12.2544 14.2657 12.2296 14.3271C12.2048 14.3885 12.1632 14.4417 12.1096 14.4807C12.056 14.5196 11.9926 14.5427 11.9265 14.5473C11.8604 14.5519 11.7944 14.5378 11.7359 14.5067L8.65723 12.888C8.45438 12.7815 8.22868 12.7258 7.99956 12.7258C7.77044 12.7258 7.54475 12.7815 7.3419 12.888L4.2639 14.5067C4.20545 14.5376 4.1395 14.5515 4.07353 14.5468C4.00757 14.5421 3.94424 14.519 3.89076 14.4801C3.83728 14.4413 3.79579 14.3881 3.771 14.3268C3.74622 14.2655 3.73914 14.1985 3.75056 14.1333L4.3379 10.7073C4.3767 10.4812 4.35989 10.2489 4.28892 10.0307C4.21796 9.81246 4.09497 9.61477 3.93056 9.45467L1.4399 7.03C1.39229 6.98402 1.35856 6.9256 1.34254 6.86138C1.32652 6.79717 1.32886 6.72975 1.34928 6.66679C1.36971 6.60384 1.40741 6.5479 1.45808 6.50532C1.50876 6.46275 1.57037 6.43527 1.6359 6.426L5.07923 5.92267C5.30607 5.88967 5.52149 5.80204 5.70695 5.66733C5.89242 5.53261 6.04237 5.35485 6.1439 5.14933L7.68323 2.03Z"
                    stroke="#434447"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                Favorites
              </a>
              <div className="nav_links_right" href="#">
                <div className="inputsearch_nav">
                  <input
                    className="inputy_nav"
                    type="Search"
                    placeholder="Search"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="15"
                    viewBox="0 0 14 15"
                    fill="none"
                  >
                    <path
                      d="M9.57576 10.0756L11.6668 12.1667L9.57576 10.0756ZM10.8184 7.07575C10.8184 9.41877 8.91898 11.3182 6.57596 11.3182C4.2329 11.3182 2.3335 9.41877 2.3335 7.07575C2.3335 4.73274 4.2329 2.83334 6.57596 2.83334C8.91898 2.83334 10.8184 4.73274 10.8184 7.07575Z"
                      stroke="#141519"
                      stroke-width="1.33333"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="line_middle"></div>
              <button onClick={handleShowNoti} className="bellicon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="19"
                  viewBox="0 0 18 19"
                  fill="none"
                >
                  <path
                    d="M7.70117 16.25C7.83283 16.478 8.02218 16.6674 8.25021 16.799C8.47823 16.9306 8.73688 16.9999 9.00017 16.9999C9.26346 16.9999 9.52212 16.9306 9.75014 16.799C9.97816 16.6674 10.1675 16.478 10.2992 16.25"
                    stroke="#141519"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.44644 11.9945C2.34846 12.1019 2.28381 12.2354 2.26033 12.3789C2.23686 12.5223 2.25558 12.6695 2.31422 12.8025C2.37286 12.9356 2.46889 13.0487 2.59063 13.1281C2.71237 13.2075 2.85457 13.2499 2.99994 13.25H14.9999C15.1453 13.2501 15.2875 13.2079 15.4093 13.1286C15.5312 13.0493 15.6273 12.9363 15.6861 12.8034C15.7449 12.6705 15.7638 12.5233 15.7405 12.3798C15.7172 12.2364 15.6528 12.1028 15.5549 11.9952C14.5574 10.967 13.4999 9.87425 13.4999 6.5C13.4999 5.30653 13.0258 4.16193 12.1819 3.31802C11.338 2.47411 10.1934 2 8.99994 2C7.80647 2 6.66187 2.47411 5.81796 3.31802C4.97405 4.16193 4.49994 5.30653 4.49994 6.5C4.49994 9.87425 3.44169 10.967 2.44644 11.9945Z"
                    stroke="#141519"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <div className="profile_nav">
                <a href="#">
                  <img
                    onClick={handleShowProfile}
                    className="img-fluid"
                    src="\assets\exploreimgs\profile.svg"
                    alt=""
                  />
                </a>
                <a href="#">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                  >
                    <path
                      d="M2.6665 8.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M2.6665 12.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M2.6665 4.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="top_div_mobile">
          <div className="nav_mobile">
            <img
              src="\assets\landingassets\cryptobasicsvg.svg"
              alt=""
              className="img-fluid"
            />
            <div className="right_mobile_nav">
              <button onClick={handleShowNoti} className="bellicon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="19"
                  viewBox="0 0 18 19"
                  fill="none"
                >
                  <path
                    d="M7.70117 16.25C7.83283 16.478 8.02218 16.6674 8.25021 16.799C8.47823 16.9306 8.73688 16.9999 9.00017 16.9999C9.26346 16.9999 9.52212 16.9306 9.75014 16.799C9.97816 16.6674 10.1675 16.478 10.2992 16.25"
                    stroke="#141519"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M2.44644 11.9945C2.34846 12.1019 2.28381 12.2354 2.26033 12.3789C2.23686 12.5223 2.25558 12.6695 2.31422 12.8025C2.37286 12.9356 2.46889 13.0487 2.59063 13.1281C2.71237 13.2075 2.85457 13.2499 2.99994 13.25H14.9999C15.1453 13.2501 15.2875 13.2079 15.4093 13.1286C15.5312 13.0493 15.6273 12.9363 15.6861 12.8034C15.7449 12.6705 15.7638 12.5233 15.7405 12.3798C15.7172 12.2364 15.6528 12.1028 15.5549 11.9952C14.5574 10.967 13.4999 9.87425 13.4999 6.5C13.4999 5.30653 13.0258 4.16193 12.1819 3.31802C11.338 2.47411 10.1934 2 8.99994 2C7.80647 2 6.66187 2.47411 5.81796 3.31802C4.97405 4.16193 4.49994 5.30653 4.49994 6.5C4.49994 9.87425 3.44169 10.967 2.44644 11.9945Z"
                    stroke="#141519"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
              <div className="profile_nav">
                <a href="#">
                  <img
                    className="img-fluid"
                    src="\assets\exploreimgs\profile.svg"
                    alt=""
                    onClick={handleShowProfile}
                  />
                </a>
                <a href="#">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="17"
                    viewBox="0 0 16 17"
                    fill="none"
                  >
                    <path
                      d="M2.6665 8.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M2.6665 12.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M2.6665 4.5H13.3332"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProfileOffcanvas
        showProfile={showProfile}
        setShowProfile={setShowProfile}
      />
      <NotificationOffcanvas showNoti={showNoti} setShowNoti={setShowNoti} />
    </>
  );
};

export default Explorenavbar;
