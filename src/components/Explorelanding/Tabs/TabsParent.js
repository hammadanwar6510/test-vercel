import React, { useState } from "react";

import TopTable from "./TopTable";

const TabsParent = () => {
  const [tabs, setTabs] = useState("allcrypto");

  const [subTabs, setSubTabs] = useState("top");

  const parentTabs = () => {
    return (
      <>
        <span
          className={`${tabs === "allcrypto" ? "active" : ""}`}
          onClick={() => setTabs("allcrypto")}
        >
          All Crypto
        </span>
        <span
          className={`${tabs === "highlights" ? "active" : ""}`}
          onClick={() => setTabs("highlights")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M5.83337 7H12.25"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5.83337 10.5H12.25"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5.83337 3.5H12.25"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.33337 5.83331H3.50004"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M2.33337 3.5H2.91671V5.83333"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M3.50004 10.5H2.33337C2.33337 9.91667 3.50004 9.33333 3.50004 8.75C3.50004 8.16667 2.91671 7.875 2.33337 8.16667"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>{" "}
          Highlights
        </span>
        <span
          className={`${tabs === "categories" ? "active" : ""}`}
          onClick={() => setTabs("categories")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M4.84172 5.83334C4.76652 5.83745 4.69165 5.82067 4.62539 5.78488C4.55913 5.74909 4.50406 5.69567 4.46627 5.63053C4.42848 5.56539 4.40944 5.49106 4.41125 5.41578C4.41307 5.34049 4.43567 5.26717 4.47655 5.20393L6.65005 1.75001C6.68421 1.68851 6.73367 1.63687 6.79365 1.60011C6.85363 1.56335 6.92208 1.5427 6.99239 1.54018C7.06269 1.53766 7.13245 1.55334 7.19491 1.58571C7.25737 1.61808 7.31041 1.66603 7.34889 1.72493L9.50839 5.19168C9.55095 5.2528 9.57598 5.32441 9.58078 5.39875C9.58557 5.47308 9.56993 5.54731 9.53557 5.6134C9.5012 5.67948 9.44941 5.73491 9.38581 5.77368C9.3222 5.81245 9.24921 5.83308 9.17472 5.83334H4.84172Z"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M5.25 8.16669H2.33333C2.01117 8.16669 1.75 8.42785 1.75 8.75002V11.6667C1.75 11.9889 2.01117 12.25 2.33333 12.25H5.25C5.57217 12.25 5.83333 11.9889 5.83333 11.6667V8.75002C5.83333 8.42785 5.57217 8.16669 5.25 8.16669Z"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M10.2083 12.25C11.3359 12.25 12.25 11.3359 12.25 10.2084C12.25 9.08077 11.3359 8.16669 10.2083 8.16669C9.08071 8.16669 8.16663 9.08077 8.16663 10.2084C8.16663 11.3359 9.08071 12.25 10.2083 12.25Z"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>{" "}
          Categories
        </span>
        <span
          className={`${tabs === "assets" ? "active" : ""}`}
          onClick={() => setTabs("assets")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <g clip-path="url(#clip0_430_9211)">
              <path
                d="M6.99996 12.8334C10.2216 12.8334 12.8333 10.2217 12.8333 7.00002C12.8333 3.77836 10.2216 1.16669 6.99996 1.16669C3.7783 1.16669 1.16663 3.77836 1.16663 7.00002C1.16663 10.2217 3.7783 12.8334 6.99996 12.8334Z"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M6.99996 1.16669C5.5021 2.73944 4.66663 4.82812 4.66663 7.00002C4.66663 9.17192 5.5021 11.2606 6.99996 12.8334C8.49782 11.2606 9.33329 9.17192 9.33329 7.00002C9.33329 4.82812 8.49782 2.73944 6.99996 1.16669Z"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M1.16663 7H12.8333"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_430_9211">
                <rect width="14" height="14" fill="white" />
              </clipPath>
            </defs>
          </svg>
          Real-World Assets
        </span>
        <span
          className={`${tabs === "nfts" ? "active" : ""}`}
          onClick={() => setTabs("nfts")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M7.00008 12.8334C5.45299 12.8334 3.96925 12.2188 2.87529 11.1248C1.78133 10.0308 1.16675 8.54712 1.16675 7.00002C1.16675 5.45292 1.78133 3.96919 2.87529 2.87523C3.96925 1.78127 5.45299 1.16669 7.00008 1.16669C8.54718 1.16669 10.0309 1.71981 11.1249 2.70438C12.2188 3.68894 12.8334 5.0243 12.8334 6.41669C12.8334 7.19024 12.5261 7.9321 11.9791 8.47908C11.4322 9.02606 10.6903 9.33335 9.91675 9.33335H8.60425C8.41467 9.33335 8.22883 9.38615 8.06756 9.48581C7.9063 9.58548 7.77597 9.72809 7.69119 9.89766C7.6064 10.0672 7.57051 10.257 7.58754 10.4459C7.60457 10.6347 7.67383 10.815 7.78758 10.9667L7.96258 11.2C8.07633 11.3517 8.1456 11.532 8.16262 11.7208C8.17965 11.9097 8.14376 12.0995 8.05898 12.2691C7.97419 12.4386 7.84387 12.5812 7.6826 12.6809C7.52133 12.7806 7.3355 12.8334 7.14592 12.8334H7.00008Z"
              stroke="#4A4A4A"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>{" "}
          NFTs
        </span>
        <span
          className={`${tabs === "token" ? "active" : ""}`}
          onClick={() => setTabs("token")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <g clip-path="url(#clip0_430_9225)">
              <path
                d="M4.66675 8.16669C6.59974 8.16669 8.16675 6.59968 8.16675 4.66669C8.16675 2.73369 6.59974 1.16669 4.66675 1.16669C2.73375 1.16669 1.16675 2.73369 1.16675 4.66669C1.16675 6.59968 2.73375 8.16669 4.66675 8.16669Z"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M10.5526 6.04919C11.104 6.25478 11.5947 6.59609 11.9793 7.04156C12.3638 7.48703 12.6299 8.02229 12.7528 8.59782C12.8756 9.17335 12.8514 9.77058 12.6823 10.3343C12.5133 10.898 12.2048 11.4099 11.7854 11.8228C11.366 12.2357 10.8493 12.5361 10.2831 12.6964C9.7168 12.8567 9.11926 12.8716 8.54572 12.7397C7.97218 12.6079 7.44114 12.3335 7.00172 11.942C6.5623 11.5506 6.22869 11.0546 6.03174 10.5"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M4.08325 3.5H4.66659V5.83333"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M9.74741 8.09668L10.1557 8.51085L8.51074 10.1558"
                stroke="#4A4A4A"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </g>
            <defs>
              <clipPath id="clip0_430_9225">
                <rect width="14" height="14" fill="white" />
              </clipPath>
            </defs>
          </svg>
          Token Unlocks
        </span>
        <span
          className={`${tabs === "binance" ? "active" : ""}`}
          onClick={() => setTabs("binance")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M4.95841 8.45833C5.34519 8.45833 5.71612 8.30469 5.98961 8.0312C6.2631 7.75771 6.41675 7.38677 6.41675 7C6.41675 6.195 6.12508 5.83333 5.83341 5.25C5.20808 3.99992 5.70275 2.88517 7.00008 1.75C7.29175 3.20833 8.16675 4.60833 9.33342 5.54167C10.5001 6.475 11.0834 7.58333 11.0834 8.75C11.0834 9.28623 10.9778 9.81721 10.7726 10.3126C10.5674 10.808 10.2666 11.2582 9.88743 11.6374C9.50826 12.0165 9.05812 12.3173 8.56271 12.5225C8.06729 12.7277 7.53631 12.8333 7.00008 12.8333C6.46385 12.8333 5.93287 12.7277 5.43746 12.5225C4.94204 12.3173 4.4919 12.0165 4.11273 11.6374C3.73356 11.2582 3.43278 10.808 3.22757 10.3126C3.02237 9.81721 2.91675 9.28623 2.91675 8.75C2.91675 8.07742 3.16933 7.41183 3.50008 7C3.50008 7.38677 3.65373 7.75771 3.92722 8.0312C4.20071 8.30469 4.57164 8.45833 4.95841 8.45833Z"
              stroke="#141519"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Binance Alpha
        </span>
        <span
          className={`${tabs === "memes" ? "active" : ""}`}
          onClick={() => setTabs("memes")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M4.95841 8.45833C5.34519 8.45833 5.71612 8.30469 5.98961 8.0312C6.2631 7.75771 6.41675 7.38677 6.41675 7C6.41675 6.195 6.12508 5.83333 5.83341 5.25C5.20808 3.99992 5.70275 2.88517 7.00008 1.75C7.29175 3.20833 8.16675 4.60833 9.33342 5.54167C10.5001 6.475 11.0834 7.58333 11.0834 8.75C11.0834 9.28623 10.9778 9.81721 10.7726 10.3126C10.5674 10.808 10.2666 11.2582 9.88743 11.6374C9.50826 12.0165 9.05812 12.3173 8.56271 12.5225C8.06729 12.7277 7.53631 12.8333 7.00008 12.8333C6.46385 12.8333 5.93287 12.7277 5.43746 12.5225C4.94204 12.3173 4.4919 12.0165 4.11273 11.6374C3.73356 11.2582 3.43278 10.808 3.22757 10.3126C3.02237 9.81721 2.91675 9.28623 2.91675 8.75C2.91675 8.07742 3.16933 7.41183 3.50008 7C3.50008 7.38677 3.65373 7.75771 3.92722 8.0312C4.20071 8.30469 4.57164 8.45833 4.95841 8.45833Z"
              stroke="#141519"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Memes
        </span>
        <span
          className={`${tabs === "privacy" ? "active" : ""}`}
          onClick={() => setTabs("privacy")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M4.95841 8.45833C5.34519 8.45833 5.71612 8.30469 5.98961 8.0312C6.2631 7.75771 6.41675 7.38677 6.41675 7C6.41675 6.195 6.12508 5.83333 5.83341 5.25C5.20808 3.99992 5.70275 2.88517 7.00008 1.75C7.29175 3.20833 8.16675 4.60833 9.33342 5.54167C10.5001 6.475 11.0834 7.58333 11.0834 8.75C11.0834 9.28623 10.9778 9.81721 10.7726 10.3126C10.5674 10.808 10.2666 11.2582 9.88743 11.6374C9.50826 12.0165 9.05812 12.3173 8.56271 12.5225C8.06729 12.7277 7.53631 12.8333 7.00008 12.8333C6.46385 12.8333 5.93287 12.7277 5.43746 12.5225C4.94204 12.3173 4.4919 12.0165 4.11273 11.6374C3.73356 11.2582 3.43278 10.808 3.22757 10.3126C3.02237 9.81721 2.91675 9.28623 2.91675 8.75C2.91675 8.07742 3.16933 7.41183 3.50008 7C3.50008 7.38677 3.65373 7.75771 3.92722 8.0312C4.20071 8.30469 4.57164 8.45833 4.95841 8.45833Z"
              stroke="#141519"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Privacy
        </span>
        <span
          className={`${tabs === "mining" ? "active" : ""}`}
          onClick={() => setTabs("mining")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
          >
            <path
              d="M4.95841 8.45833C5.34519 8.45833 5.71612 8.30469 5.98961 8.0312C6.2631 7.75771 6.41675 7.38677 6.41675 7C6.41675 6.195 6.12508 5.83333 5.83341 5.25C5.20808 3.99992 5.70275 2.88517 7.00008 1.75C7.29175 3.20833 8.16675 4.60833 9.33342 5.54167C10.5001 6.475 11.0834 7.58333 11.0834 8.75C11.0834 9.28623 10.9778 9.81721 10.7726 10.3126C10.5674 10.808 10.2666 11.2582 9.88743 11.6374C9.50826 12.0165 9.05812 12.3173 8.56271 12.5225C8.06729 12.7277 7.53631 12.8333 7.00008 12.8333C6.46385 12.8333 5.93287 12.7277 5.43746 12.5225C4.94204 12.3173 4.4919 12.0165 4.11273 11.6374C3.73356 11.2582 3.43278 10.808 3.22757 10.3126C3.02237 9.81721 2.91675 9.28623 2.91675 8.75C2.91675 8.07742 3.16933 7.41183 3.50008 7C3.50008 7.38677 3.65373 7.75771 3.92722 8.0312C4.20071 8.30469 4.57164 8.45833 4.95841 8.45833Z"
              stroke="#141519"
              stroke-width="1.25"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Mobile Mining
        </span>
      </>
    );
  };

  const subHeading = () => {
    return (
      <>
        <span
          className={`${subTabs === "top" ? "active" : ""}`}
          onClick={() => setSubTabs("top")}
        >
          Top
        </span>
        <span
          className={`${subTabs === "trending" ? "active" : ""}`}
          onClick={() => setSubTabs("trending")}
        >
          Trending
        </span>
        <span
          className={`${subTabs === "new" ? "active" : ""}`}
          onClick={() => setSubTabs("new")}
        >
          New
        </span>
        <span
          className={`${subTabs === "gainers" ? "active" : ""}`}
          onClick={() => setSubTabs("gainers")}
        >
          Gainers
        </span>
        <span
          className={`${subTabs === "mostviewed" ? "active" : ""}`}
          onClick={() => setSubTabs("mostviewed")}
        >
          Most Viewed
        </span>
      </>
    );
  };

  return (
    <>
      <section className="top_tabs">
        <div className="full-container">
          <div className="main_tabsinner">
            <div className="parenttabs">{parentTabs()}</div>

            {tabs === "allcrypto" ? (
              <>
                <div className="subtabs">
                  <div className="subtabs__left">{subHeading()}</div>

                  <button className="filters">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M5.83345 11.6667C5.8334 11.7751 5.86355 11.8813 5.92053 11.9736C5.97751 12.0658 6.05906 12.1403 6.15603 12.1887L7.3227 12.7721C7.41165 12.8165 7.5105 12.8375 7.60984 12.833C7.70918 12.8285 7.80573 12.7987 7.8903 12.7464C7.97487 12.6941 8.04467 12.621 8.09306 12.5341C8.14145 12.4472 8.16683 12.3494 8.16678 12.25V8.16667C8.16691 7.87756 8.27439 7.59879 8.46837 7.38442L12.6818 2.72417C12.7573 2.64049 12.807 2.53673 12.8248 2.42543C12.8426 2.31413 12.8277 2.20006 12.7821 2.09701C12.7364 1.99396 12.6619 1.90635 12.5675 1.84476C12.4731 1.78318 12.3628 1.75027 12.2501 1.75H1.75012C1.6373 1.75004 1.52692 1.78279 1.43234 1.84429C1.33777 1.90578 1.26305 1.99338 1.21724 2.09648C1.17144 2.19957 1.15651 2.31374 1.17426 2.42514C1.19202 2.53655 1.2417 2.64042 1.31728 2.72417L5.53186 7.38442C5.72584 7.59879 5.83332 7.87756 5.83345 8.16667V11.6667Z"
                        stroke="#616161"
                        stroke-width="1.25"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                    Filters
                  </button>
                </div>

                {subTabs === "top" ? <TopTable /> : ""}
              </>
            ) : (
              ""
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default TabsParent;
