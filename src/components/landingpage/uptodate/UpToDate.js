import React from "react";

const UpToDate = () => {
  return (
    <section id="uptodate">
      <div className="uptodate__main">
        <div className="uptodate__left">
          <h3 className="heading">
            Interested to stay up-to-date with cryptocurrencies?
            <span>
              Get the latest crypto news, updates, and reports by subscribing to
              our free newsletter.
            </span>
          </h3>
        </div>
        <div className="uptodate__right">
          <input type="text" placeholder="Enter Email Address" />
          <button className="subscribe">Subscribe</button>
        </div>
      </div>
    </section>
  );
};

export default UpToDate;
