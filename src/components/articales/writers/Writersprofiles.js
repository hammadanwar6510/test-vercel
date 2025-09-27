import Link from "next/link";
import React from "react";
import { Dropdown, Pagination } from "react-bootstrap";

const Writersprofiles = () => {
  return (
    <>
      <section className="maineventsss">
        <div className="small-container ">
          <div className="eventsbox">
            <div className="innerboxmain">
              <div className="upperhead">
                <div className="lefthead">
                  <h2>Writers</h2>
                </div>
                <div className="righthead writers_width">
                  <div className="maindrop">
                    <Dropdown>
                      <Dropdown.Toggle className="mainbtnn" id="dropdown-basic">
                        Sort By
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
                        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                        <Dropdown.Item href="#/action-2">
                          Another action
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-3">
                          Something else
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>

                  <div className="searchbar">
                    <input
                      className="input_writer"
                      type="search"
                      placeholder="Search"
                    />
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        d="M9.57624 9.57551L11.6673 11.6666L9.57624 9.57551ZM10.8189 6.57566C10.8189 8.91868 8.91947 10.8181 6.57645 10.8181C4.23339 10.8181 2.33398 8.91868 2.33398 6.57566C2.33398 4.23264 4.23339 2.33325 6.57645 2.33325C8.91947 2.33325 10.8189 4.23264 10.8189 6.57566Z"
                        stroke="#141519"
                        stroke-width="1.33333"
                        stroke-miterlimit="10"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="maincards">
                <div className="searchbar_mobile">
                  <input
                    className="input_writer"
                    type="search"
                    placeholder="Search"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                  >
                    <path
                      d="M9.57624 9.57551L11.6673 11.6666L9.57624 9.57551ZM10.8189 6.57566C10.8189 8.91868 8.91947 10.8181 6.57645 10.8181C4.23339 10.8181 2.33398 8.91868 2.33398 6.57566C2.33398 4.23264 4.23339 2.33325 6.57645 2.33325C8.91947 2.33325 10.8189 4.23264 10.8189 6.57566Z"
                      stroke="#141519"
                      stroke-width="1.33333"
                      stroke-miterlimit="10"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                  </svg>
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  <button className="follow_btn">Follow</button>
                  {/* <button className="following_btn">Following</button> */}
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  <button className="follow_btn">Follow</button>
                  {/* <button className="following_btn">Following</button> */}
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  {/* <button className="follow_btn">Follow</button> */}
                  <button className="following_btn">Following</button>
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  {/* <button className="follow_btn">Follow</button> */}
                  <button className="following_btn">Following</button>
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  <button className="follow_btn">Follow</button>
                  {/* <button className="following_btn">Following</button> */}
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  {/* <button className="follow_btn">Follow</button> */}
                  <button className="following_btn">Following</button>
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  <button className="follow_btn">Follow</button>
                  {/* <button className="following_btn">Following</button> */}
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  {/* <button className="follow_btn">Follow</button> */}
                  <button className="following_btn">Following</button>
                </div>
                <div className="cardinner">
                  <div className="profile_img">
                    <img src="\assets\profiles\dennis.svg" alt="" />
                  </div>
                  <h4 className="name_tag">Autumn Phillips</h4>
                  <p className="text_writer">
                    Journalist and storyteller exploring global tech trends,
                    crypto, and blockchain innovation.
                  </p>
                  <div className="count_writer">
                    <div className="tag_count">
                      <span className="followers">Followers</span>
                      <h4 className="count">3.52K</h4>
                    </div>
                    <div className="tag_count">
                      <span className="followers">Articles</span>
                      <h4 className="count">215</h4>
                    </div>
                  </div>
                  <button className="follow_btn">Follow</button>
                  {/* <button className="following_btn">Following</button> */}
                </div>
              </div>
              <div className="mainparent">
                <div className="left">
                  <p className="para">Showing 1 - 100 out of 9509</p>
                  <div className="maindrop">
                    <Dropdown>
                      <Dropdown.Toggle id="dropdown-basic">
                        10{" "}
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
                          10{" "}
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="12"
                            height="10"
                            viewBox="0 0 12 10"
                            fill="none"
                          >
                            <path
                              d="M2 5.19997L4.54531 8L10 2"
                              stroke="#724EF7"
                              stroke-width="1.5"
                              stroke-linecap="square"
                            />
                          </svg>
                        </Dropdown.Item>
                        <Dropdown.Item href="#/action-2">30</Dropdown.Item>
                        <Dropdown.Item href="#/action-3">50</Dropdown.Item>
                        <Dropdown.Item href="#/action-4">100</Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </div>
                <div className="right">
                  <img
                    src="/assets/exploreimgs/arrowleft.png"
                    alt="img"
                    className="img-fluid"
                  />

                  <Pagination>
                    <Pagination.Item active>{1}</Pagination.Item>
                    <Pagination.Item>{2}</Pagination.Item>
                    <Pagination.Item>{3}</Pagination.Item>
                    <Pagination.Item>{5}</Pagination.Item>
                    <Pagination.Ellipsis />
                    <Pagination.Item>{96}</Pagination.Item>
                  </Pagination>

                  <img
                    src="/assets/exploreimgs/arrowright.png"
                    alt="img"
                    className="img-fluid"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Writersprofiles;
