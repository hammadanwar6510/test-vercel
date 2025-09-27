import React, { useState, useEffect } from "react";
import Offcanvas from "react-bootstrap/Offcanvas";
import Link from "next/link";
import Router, { useRouter } from 'next/router';
import { toast } from "react-toastify";
import axios from "axios";

const ProfileOffcanvas = ({ showProfile, setShowProfile }) => {
  var router = useRouter();
  const [emailuser, setEmailuser] = useState("");
  const API_URL = "http://192.168.30.61:8082/auth/users/logout";
  const LogoutfromApp = () => {
    try {
      const response = axios.delete(API_URL, {
        headers: {
          Authorization: `Bearer ${emailuser?.accessToken}`,
          "Content-Type": "application/json",
        },
      });
      if (response) {
        localStorage.removeItem("eeee")
        router.push('/signin')
        return response.data;
      } else {
        return null;
      }
    } catch (error) {
      throw error;
    }
  };

  useEffect(() => {
    // console.log("called this useffect or not")
    const emailuserss = JSON.parse(localStorage.getItem("eeee"));

    if (emailuserss) {
      setEmailuser(emailuserss?.data);
    }
  }, []);

  return (
    <div className="profile">
      <Offcanvas
        className="profileoffcanvas"
        placement="end"
        show={showProfile}
        onHide={() => setShowProfile(false)}
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>
            <div className="header__container">
              <div className="pfp_profile">
                <img
                  className="pfp_profile_img"
                  src="/assets/profiles/profile.svg"
                  alt="pfp"
                />
              </div>
              <h3>
                Hi, {emailuser?.userName} <span>{emailuser?.email}</span>
              </h3>
            </div>
            <svg
              className="svg_close"
              onClick={() => setShowProfile(false)}
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
            >
              <path
                d="M12.75 9H2.25"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M8.25 13.5L12.75 9L8.25 4.5"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M15.75 3.75V14.25"
                stroke="#141519"
                stroke-width="1.25"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <a href="/myprofile" className="container__prnt">
            <div className="container__child">
              <div className="pfp_profile">
                <img
                  className="pfp_profile_img"
                  src="\assets\profiles\profile_img.svg"
                  alt="pfp"
                />
              </div>
              <p className="profile_text">Profile</p>
            </div>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M12 5.33334L14.6667 8L12 10.6667"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M1.33301 8H14.6663"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
          <a href="/profilesetting" className="container__prnt">
            <div className="container__child">
              <div className="pfp_profile">
                <img
                  className="pfp_profile_img"
                  src="\assets\profiles\profilesetting.svg"
                  alt="pfp"
                />
              </div>
              <p className="profile_text">Profile Settings</p>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M12 5.33334L14.6667 8L12 10.6667"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M1.33301 8H14.6663"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
          <a href="#" onClick={LogoutfromApp} className="container__prnt">
            <div className="container__child">
              <div className="pfp_profile">
                <img
                  className="pfp_profile_img"
                  src="\assets\profiles\logout.svg"
                  alt="pfp"
                />
              </div>
              <p className="profile_text">Log Out</p>
            </div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M12 5.33334L14.6667 8L12 10.6667"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
              <path
                d="M1.33301 8H14.6663"
                stroke="#616161"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  );
};

export default ProfileOffcanvas;
