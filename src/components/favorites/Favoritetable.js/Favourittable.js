import React from "react";

const Favourittable = () => {
  return (
    <>
      <section className="favourittable_main">
        <div className="full-container">
          <div className="favourittable_header">
            <h1 className="favourittable_title">My Favorites</h1>
            <div className="favourittable_actions">
              <button className="favourittable_btn_new">New Asset</button>
              <button className="favourittable_btn_customize">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className="favourittable_customize_icon"
                >
                  <path
                    d="M7 8.75V1.75"
                    stroke="#0070C5"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12.25 8.75V11.0833C12.25 11.3928 12.1271 11.6895 11.9083 11.9083C11.6895 12.1271 11.3928 12.25 11.0833 12.25H2.91667C2.60725 12.25 2.3105 12.1271 2.09171 11.9083C1.87292 11.6895 1.75 11.3928 1.75 11.0833V8.75"
                    stroke="#0070C5"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M4.0835 5.8335L7.00016 8.75016L9.91683 5.8335"
                    stroke="#0070C5"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="favourittable_customize_text">Customize</span>
              </button>
              <img
                src="\assets\profiles\threedotsvg.svg"
                alt="options"
                className="favourittable_options_icon"
              />
            </div>
          </div>

          <div className="favourittable_subheader">
            <div className="favourittable_tabs">
              <h4 className="favourittable_tab favourittable_tab--active">
                Coins
              </h4>
              <h4 className="favourittable_tab">DexScan</h4>
            </div>
            <p className="favourittable_summary">8 coins in total</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Favourittable;
