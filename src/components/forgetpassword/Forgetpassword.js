import React, { useState } from "react";
import Link from "next/link";
import Router, { useRouter } from 'next/router';
import { toast } from "react-toastify";
import axios from "axios";


const Forgetpassword = () => {
  var router = useRouter();

  const [email, setemail] = useState(null)
  const [erroremail, seterroremail] = useState('')


  const ForgotPassword = () => {

    if (ValidFeilds()) {
      var config = {
        method: 'post',
        url: `http://192.168.30.61:8082/auth/users/forget-password`,
        data: {
          ...(email && { email: email }),
        },
      };
      axios(config)
        .then(function (res) {
          if (res) {
            // console.log("responce here is", res?.data?.accessToken, res?.data)
            toast.success("User Login in Successfully");
            setemail('')
            seterroremail('')
            localStorage.setItem("eeee", JSON.stringify(res?.data));
            router.push('/emailverification')
          }
        })
        .catch(function (error) {
          seterroremail('')
          // console.log(error.message, "ssssss");
          toast.error(error?.response?.data?.message);
        });
    }
  };

  const ValidFeilds = () => {
    let isValid = true;

    if (!email || email.trim() === "") {
      seterroremail("Email is required");
      isValid = false;
    } else {
      seterroremail(null);
    }
    return isValid;
  };


  const Handleemail = (e) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const isValid = emailRegex.test(e);
    setemail(e)
    if (e === null || e === '') {
      seterroremail('Email is required')
    }
    else if (isValid === false) {
      seterroremail('Email must be valid')
    }
    else {
      seterroremail('')
    }
  }
  return (
    <>
      <section className="Signup_main">
        <div className="contianer_signup">
          <div className="main_most">
            <div className="header_signup">
              <img src="\assets\landingassets\cryptobasicsvg.svg" alt="" />
              <div className="text_header_left">
                <p className="dont_have_account">Don’t have an account?</p>
                <Link href="/signup" className="dont_account">
                  Create Account
                </Link>
              </div>
            </div>
            <div className="sign_in_display">
              <div className="mobile_view">
                <div className="cnt_main">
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
                      src="\assets\signup\signup_video.mp4"
                      type="video/mp4"
                    />
                  </video>
                  <div className="leftmain">
                    <img src="\assets\signup\signup_logo.svg" alt="" />
                    <h1 className="left_header_text">
                      One Place for All Your Digital Assets
                    </h1>
                    <p className="text_left_detail">
                      Connect wallets, sync exchanges, and secure your crypto
                      journey without the hassle.
                    </p>
                  </div>
                </div>
              </div>
              <div className="prnt_width">
                <div className="right_main">
                  <a className="link_back" href="#">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="19"
                      height="20"
                      viewBox="0 0 19 20"
                      fill="none"
                    >
                      <path
                        d="M15.0417 9.75L3.95841 9.75"
                        stroke="#0070C5"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M9.5 15.2916L3.95833 9.74992L9.5 4.20825"
                        stroke="#0070C5"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>{" "}
                    Back
                  </a>
                  <h1 className="header_signup_text">Forgot Password?</h1>
                  <p className="para_text_signup">
                    Enter your email to reset your password.
                  </p>
                  <div className="email_input">
                    <p className="email_text">Email Address</p>
                    <input value={email} onChange={(e) => Handleemail(e.target.value)} type="email" placeholder="Enter email" />
                  </div>
                  <p className='danger'>{erroremail ? erroremail : ''}</p>

                  <button onClick={ForgotPassword} className={erroremail === '' ? 'signin_button' : 'signin_button sgreeee'}>
                    Send
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Forgetpassword;
