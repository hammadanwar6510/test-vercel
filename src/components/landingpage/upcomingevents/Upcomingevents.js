import React from "react";
const Upcomingevents = () => {
  const events = [
    {
      heading: "Viction",
      date: "26 Aug, 2025",
      subheading: "Atlas Fork on Mainnet",
      detail:
        "Introducing the Atlas Hard Fork: a critical upgrade to improve performance, flexibility, and...",
      tag: ["Release", "Fork/Swap"],
      image: "/assets/landingassets/victionimg.svg",
      icon: "/assets/landingassets/viction.svg",
    },
    {
      heading: "Axelar",
      date: "26 Aug, 2025",
      subheading: "Strobe AMA",
      detail:
        "Join us at 2:00 PM UTC for an AMA session with @jason_strobe, Co-Founder & CEO of @StrobeFinan...",
      tag: ["AMA"],
      image: "/assets/landingassets/strobe.png",
      icon: "/assets/landingassets/viction.svg",
    },
    {
      heading: "Starknet",
      date: "26 Aug, 2025",
      subheading: "SNIP-31 Vote",
      detail:
        "If passed, it will allow BTC holders to lock their tokenized BTC (WBTC, tBTC, SolvBTC) directly...",
      tag: ["Vote"],
      image: "/assets/landingassets/starknet.svg",
      icon: "/assets/landingassets/viction.svg",
    },
    {
      heading: "Bio Protocol",
      date: "26 Aug, 2025",
      subheading: "Open Lab Livestream",
      detail:
        "New Bio App and discuss how researchers are using BioAgents in the wild to accelerate scientific...",
      tag: ["Livestream", "AMA"],
      image: "/assets/landingassets/bio copy.svg",
      icon: "/assets/landingassets/viction.svg",
    },
  ];
  return (
    <>
      <section id="upcoming-events">
        <div className="small-container ">
          <div className="upcoming__main">
            <div className="upcoming__top">
              <h3>Upcoming Events</h3>
              <a className="see_all" href="/events">
                <div className="see__all">
                  <p>See All</p>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M4.5 9L7.5 6L4.5 3"
                      stroke="#141519"
                      stroke-width="1.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
              </a>
            </div>

            <div className="events">
              {events.map((event, index) => (
                <a href="/detailtestnet">
                  <div className="event" key={index}>
                    <div className="top__img">
                      <img
                        className="userimg"
                        src={event.image}
                        alt="eventimg"
                      />
                    </div>
                    <div className="event__tile">
                      <div className="title__left">
                        <div className="profile_child_img">
                          <img
                            className="img_profile_chld"
                            src={event.icon}
                            alt=""
                          />
                        </div>
                        <h6>{event.heading}</h6>
                      </div>

                      <p className="date">{event.date}</p>
                    </div>

                    <div className="vertical__line"></div>

                    <h6 className="subheading">{event.subheading}</h6>
                    <p>{event.detail}</p>

                    <div className="tags">
                      {event.tag.map((t, i) => (
                        <span className="tag" key={i}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Upcomingevents;
