import React from 'react'

const Comparebanner = () => {
  return (
  <>
      <section className="banner_prntnew">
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
              Compare Coins Side by Side
            </h1>
            <p className="text_banner">
             Easily analyze multiple cryptocurrencies in one place with real-time data and AI-powered insights
            </p>

          </div>
        </div>
      </section>
    </>
  )
}

export default Comparebanner
