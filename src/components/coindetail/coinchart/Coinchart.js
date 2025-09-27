import Link from "next/link";
import React from "react";
import { useState, useEffect } from "react";
const Coinchart = () => {
  const [active, setActive] = useState("overview");
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["overview", "markets", "about", "news", "similar"];
      for (let id of sections) {
        const section = document.getElementById(id);
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActive(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <>
      <section className="chartheader">
        <div className="chartcontainer">
          <div className="chart_links_wrap">
            <div className="chart_links">
              <Link
                href="#overview"
                className={`chart_link ${
                  active === "overview" ? "active" : ""
                }`}
                onClick={() => setActive("overview")}
              >
                Overview
              </Link>

              <Link
                href="#markets"
                className={`chart_link ${active === "markets" ? "active" : ""}`}
                onClick={() => setActive("markets")}
              >
                Markets
              </Link>

              <Link
                href="#about"
                className={`chart_link ${active === "about" ? "active" : ""}`}
                onClick={() => setActive("about")}
              >
                About
              </Link>

              <Link
                href="#news"
                className={`chart_link ${active === "news" ? "active" : ""}`}
                onClick={() => setActive("news")}
              >
                News
              </Link>

              <Link
                href="#similar"
                className={`chart_link ${active === "similar" ? "active" : ""}`}
                onClick={() => setActive("similar")}
              >
                Similar Coins
              </Link>
            </div>
            <div className="chart_actions">
              <a href="/comparecoin" className="chart_action_item">
                <svg
                  className="chart_action_icon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    className="chart_action_icon_path1"
                    d="M4.66634 1.75L2.33301 4.08333L4.66634 6.41667"
                    stroke="#0070C5"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    className="chart_action_icon_path2"
                    d="M2.33301 4.08334H11.6663"
                    stroke="#0070C5"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    className="chart_action_icon_path3"
                    d="M9.33301 12.25L11.6663 9.91668L9.33301 7.58334"
                    stroke="#0070C5"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    className="chart_action_icon_path4"
                    d="M11.6663 9.91666H2.33301"
                    stroke="#0070C5"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <h6 className="chart_action_text">Compare</h6>
              </a>
              <a href="#" className="chart_action_item">
                <svg
                  className="chart_action_icon"
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    className="chart_action_icon_path5"
                    d="M6.72332 1.33874C6.74888 1.28709 6.78837 1.24362 6.83733 1.21322C6.88629 1.18282 6.94277 1.16672 7.0004 1.16672C7.05803 1.16672 7.11451 1.18282 7.16347 1.21322C7.21243 1.24362 7.25192 1.28709 7.27748 1.33874L8.62498 4.06816C8.71375 4.2478 8.84479 4.40323 9.00685 4.52109C9.1689 4.63895 9.35714 4.71572 9.5554 4.74482L12.5689 5.18582C12.626 5.1941 12.6796 5.21818 12.7238 5.25536C12.7679 5.29253 12.8007 5.34131 12.8186 5.39618C12.8364 5.45104 12.8386 5.50981 12.8247 5.56583C12.8109 5.62184 12.7817 5.67288 12.7404 5.71316L10.5611 7.83532C10.4173 7.97538 10.3098 8.14827 10.2477 8.33911C10.1856 8.52994 10.1709 8.73301 10.2046 8.93082L10.7191 11.9292C10.7292 11.9862 10.7231 12.045 10.7014 12.0987C10.6796 12.1525 10.6433 12.199 10.5964 12.2331C10.5495 12.2671 10.494 12.2873 10.4362 12.2913C10.3783 12.2954 10.3206 12.2831 10.2694 12.2558L7.57557 10.8395C7.39807 10.7463 7.20059 10.6976 7.00011 10.6976C6.79963 10.6976 6.60215 10.7463 6.42465 10.8395L3.7314 12.2558C3.68026 12.2829 3.62255 12.2951 3.56483 12.291C3.50711 12.2869 3.4517 12.2667 3.4049 12.2326C3.35811 12.1986 3.3218 12.1521 3.30012 12.0985C3.27843 12.0448 3.27223 11.9862 3.28223 11.9292L3.79615 8.93141C3.8301 8.7335 3.81539 8.5303 3.7533 8.33935C3.6912 8.14839 3.58359 7.97541 3.43973 7.83532L1.2604 5.71374C1.21875 5.67351 1.18923 5.62239 1.17521 5.5662C1.16119 5.51001 1.16324 5.45102 1.18111 5.39593C1.19899 5.34085 1.23197 5.2919 1.27631 5.25465C1.32065 5.2174 1.37456 5.19335 1.4319 5.18524L4.44482 4.74482C4.6433 4.71595 4.83179 4.63927 4.99407 4.5214C5.15635 4.40352 5.28756 4.24798 5.3764 4.06816L6.72332 1.33874Z"
                    stroke="#0070C5"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <h6 className="chart_action_text">Add to Favorites</h6>
              </a>
            </div>
          </div>
          <div className="chart_img" id="overview">
            <img
              className="img_chart_chld "
              src="\assets\coindetail\chartimg.png"
              alt=""
            />
          </div>
          <div className="mobilecahrtimg">
            <img src="\assets\coindetail\chartresponsive.png" alt="" />
          </div>
        </div>
      </section>
    </>
  );
};

export default Coinchart;
