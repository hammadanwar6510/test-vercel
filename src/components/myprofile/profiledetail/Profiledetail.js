import React from "react";

const Profiledetail = () => {
  return (
    <>
      <section className="myprofile_main">
        <div className="myprofile_header">
          <div className="myprofile_banner">
            <img
              className="myprofile_banner_img"
              src="\assets\landingassets\starknet.svg"
              alt=""
            />
          </div>
          <div className="profiledetail_prnt">
            <div className="myprofile_content">
              <div className="myprofile_user_wrapper">
                <div className="myprofile_user">
                  <div className="myprofile_user_img_wrapper">
                    <img
                      className="myprofile_user_img"
                      src="\assets\profiles\dennis.svg"
                      alt=""
                    />
                  </div>
                  <div className="myprofile_user_details">
                    <h3 className="myprofile_username">
                      Judith Rodriguez{" "}
                      <span className="myprofile_verified_icon">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          fill="none"
                        >
                          <g clip-path="url(#clip0_624_30837)">
                            <path
                              d="M1.30225 4.63105C1.20011 4.17078 1.2158 3.69216 1.34785 3.23957C1.4799 2.78698 1.72405 2.37507 2.05765 2.04203C2.39125 1.709 2.80351 1.46562 3.2562 1.33446C3.70889 1.20331 4.18735 1.18862 4.64723 1.29176C4.90034 0.895739 5.24904 0.569831 5.66118 0.34408C6.07332 0.118329 6.53563 0 7.0055 0C7.47537 0 7.93768 0.118329 8.34982 0.34408C8.76196 0.569831 9.11066 0.895739 9.36378 1.29176C9.82435 1.18817 10.3036 1.20279 10.757 1.33427C11.2105 1.46574 11.6233 1.7098 11.9571 2.04373C12.2909 2.37767 12.5348 2.79064 12.6663 3.24423C12.7977 3.69782 12.8123 4.17729 12.7087 4.63805C13.1046 4.89127 13.4304 5.24011 13.6561 5.65241C13.8817 6.0647 14 6.5272 14 6.99726C14 7.46731 13.8817 7.92981 13.6561 8.34211C13.4304 8.75441 13.1046 9.10324 12.7087 9.35646C12.8118 9.81652 12.7972 10.2952 12.6661 10.748C12.535 11.2009 12.2917 11.6133 11.9588 11.9471C11.6259 12.2808 11.2141 12.525 10.7617 12.6571C10.3093 12.7892 9.83086 12.8049 9.37077 12.7027C9.11798 13.1003 8.76901 13.4276 8.35617 13.6544C7.94333 13.8811 7.47997 14 7.009 14C6.53803 14 6.07467 13.8811 5.66183 13.6544C5.24899 13.4276 4.90001 13.1003 4.64723 12.7027C4.18735 12.8059 3.70889 12.7912 3.2562 12.6601C2.80351 12.5289 2.39125 12.2855 2.05765 11.9525C1.72405 11.6194 1.4799 11.2075 1.34785 10.7549C1.2158 10.3024 1.20011 9.82373 1.30225 9.36346C0.903346 9.11091 0.574768 8.76153 0.347082 8.34782C0.119396 7.93412 0 7.46952 0 6.99726C0 6.52499 0.119396 6.0604 0.347082 5.64669C0.574768 5.23298 0.903346 4.8836 1.30225 4.63105Z"
                              fill="#0070C5"
                            />
                            <path
                              d="M4 7L6 9L10 5"
                              stroke="white"
                              stroke-width="1.25"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_624_30837">
                              <rect width="14" height="14" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </span>
                    </h3>
                    <h6 className="myprofile_userhandle">@judith_rod_</h6>
                  </div>
                </div>
                <a href="/editprofile" className="myprofile_edit_link">
                  <button className="myprofile_edit_btn">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <g clip-path="url(#clip0_624_30842)">
                        <path
                          d="M7.58398 12.25H12.2507"
                          stroke="#0070C5"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M8.75 2.91669L11.0833 5.25002"
                          stroke="#0070C5"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M12.3508 3.97366C12.6592 3.66533 12.8325 3.2471 12.8326 2.811C12.8326 2.37489 12.6594 1.95662 12.3511 1.64821C12.0428 1.33979 11.6245 1.1665 11.1884 1.16644C10.7523 1.16639 10.3341 1.33958 10.0256 1.64792L2.24048 9.43483C2.10504 9.56987 2.00488 9.73614 1.94881 9.919L1.17823 12.4577C1.16315 12.5081 1.16201 12.5617 1.17493 12.6127C1.18785 12.6638 1.21435 12.7104 1.25161 12.7476C1.28887 12.7848 1.33551 12.8112 1.38657 12.824C1.43763 12.8369 1.49122 12.8357 1.54164 12.8205L4.08089 12.0505C4.26358 11.9949 4.42983 11.8954 4.56506 11.7606L12.3508 3.97366Z"
                          stroke="#0070C5"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </g>
                      <defs>
                        <clipPath id="clip0_624_30842">
                          <rect width="14" height="14" fill="white" />
                        </clipPath>
                      </defs>
                    </svg>
                    Edit Profile
                  </button>
                </a>
              </div>
              <p className="myprofile_bio">
                Eddie Lake is a crypto enthusiast and writer exploring Web3,
                NFTs, and decentralized finance. He focuses on blockchain
                innovation and emerging trends, providing readers with
                insightful analysis and practical knowledge about the digital
                asset ecosystem.
              </p>
              <h6 className="myprofile_joined">
                <span className="myprofile_joined_label">Joined:</span>
                January 2023
              </h6>
            </div>

            <div className="myprofile_stats">
              <div className="myprofile_stat_item">
                <h3 className="myprofile_stat_label">Following</h3>
                <h6 className="myprofile_stat_value">21.5K</h6>
              </div>
              <div className="myprofile_stat_item">
                <h3 className="myprofile_stat_label">Followers</h3>
                <h6 className="myprofile_stat_value">50</h6>
              </div>
              <div className="myprofile_stat_item">
                <h3 className="myprofile_stat_label">No. of Articles</h3>
                <h6 className="myprofile_stat_value">21</h6>
              </div>
              <div className="myprofile_stat_item myprofile_socials">
                <h3 className="myprofile_stat_label">Socials</h3>
                <div className="myprofile_social_icons">
                  <a href="" className="myprofile_social_icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                    >
                      <rect
                        y="0.625"
                        width="24"
                        height="24"
                        rx="12"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M16.5706 7.2422L4.97455 11.6854C4.18316 12.0012 4.18774 12.4399 4.82935 12.6355L7.80651 13.5583L14.6948 9.23992C15.0205 9.04301 15.3181 9.14893 15.0735 9.36469L9.49262 14.3694H9.49131L9.49262 14.37L9.28725 17.4192C9.5881 17.4192 9.72087 17.2821 9.88961 17.1203L11.3357 15.7231L14.3436 17.9307C14.8982 18.2342 15.2965 18.0782 15.4345 17.4205L17.409 8.17412C17.6111 7.36893 17.0997 7.00435 16.5706 7.2422Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                  <a href="" className="myprofile_social_icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                    >
                      <rect
                        y="0.625"
                        width="24"
                        height="24"
                        rx="12"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M15.1365 7.17047H16.8093L13.1547 11.7915L17.454 18.0796H14.0877L11.4511 14.2659L8.43415 18.0796H6.76034L10.6693 13.1369L6.54492 7.17047H9.99671L12.38 10.6564L15.1365 7.17047ZM14.5494 16.9719H15.4763L9.49305 8.21998H8.49837L14.5494 16.9719Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                  <a href="" className="myprofile_social_icon">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="25"
                      viewBox="0 0 24 25"
                      fill="none"
                    >
                      <rect
                        y="0.625"
                        width="24"
                        height="24"
                        rx="12"
                        fill="#E0EDF8"
                      />
                      <path
                        d="M11.9995 10.8796C12.9635 10.8796 13.7449 11.661 13.7449 12.625C13.7449 13.589 12.9635 14.3705 11.9995 14.3705C11.0355 14.3705 10.254 13.589 10.254 12.625C10.254 11.661 11.0355 10.8796 11.9995 10.8796Z"
                        fill="#0070C5"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M14.3995 7.17047C15.2093 7.17139 15.9857 7.49352 16.5583 8.06616C17.131 8.6388 17.4531 9.41518 17.454 10.225V15.025C17.4531 15.8349 17.131 16.6112 16.5583 17.1839C15.9857 17.7565 15.2093 18.0786 14.3995 18.0796H9.59947C8.78963 18.0786 8.01325 17.7565 7.44061 17.1839C6.86797 16.6112 6.54584 15.8349 6.54492 15.025V10.225C6.54584 9.41518 6.86797 8.6388 7.44061 8.06616C8.01325 7.49352 8.78963 7.17139 9.59947 7.17047H14.3995ZM13.0014 10.2061C12.523 10.0079 11.9966 9.9561 11.4887 10.0571C10.9808 10.1581 10.5143 10.4075 10.1481 10.7737C9.78196 11.1398 9.53259 11.6064 9.43157 12.1142C9.33055 12.6221 9.38239 13.1486 9.58056 13.627C9.77872 14.1054 10.1143 14.5142 10.5449 14.8019C10.9755 15.0896 11.4816 15.2432 11.9995 15.2432C12.6936 15.2424 13.3591 14.9663 13.8499 14.4755C14.3407 13.9846 14.6169 13.3192 14.6176 12.625C14.6176 12.1072 14.4641 11.601 14.1764 11.1705C13.8887 10.7399 13.4798 10.4043 13.0014 10.2061ZM15.0863 9.18391C14.9667 9.13438 14.8351 9.12143 14.7081 9.14668C14.5812 9.17193 14.4645 9.23428 14.373 9.32582C14.2815 9.41736 14.2191 9.534 14.1939 9.66097C14.1686 9.78793 14.1816 9.91952 14.2311 10.0391C14.2806 10.1587 14.3645 10.261 14.4722 10.3329C14.5798 10.4048 14.7064 10.4432 14.8358 10.4432C15.0094 10.4432 15.1759 10.3742 15.2987 10.2515C15.4214 10.1287 15.4904 9.96225 15.4904 9.78865C15.4904 9.6592 15.452 9.53264 15.3801 9.425C15.3081 9.31736 15.2059 9.23345 15.0863 9.18391Z"
                        fill="#0070C5"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Profiledetail;
