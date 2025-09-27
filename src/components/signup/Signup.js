import React, { useState } from "react";
import Link from "next/link";
import Router, { useRouter } from 'next/router';
import { toast } from "react-toastify";
import { useGoogleLogin } from "@react-oauth/google";

import axios from "axios";
const Signup = () => {

  var router = useRouter();

  const [username, setusername] = useState(null)
  const [email, setemail] = useState(null)
  const [password, setpassword] = useState(null)
  const [passwordcheck, setpasswordcheck] = useState(false)
  const [erroremail, seterroremail] = useState('')
  const [errorpassowrd, seterrorpassowrd] = useState('')
  const [errorusername, seterrorusername] = useState('')

  const Signup = () => {
    if (ValidFeilds()) {
      var config = {
        method: 'post',
        url: `http://192.168.30.61:8082/auth/users/signup`,
        data: {
          ...(email && { email: email }),
          password: password,
          ...(username && { userName: username })
        },
      };
      axios(config)
        .then(function (res) {
          if (res) {
            // console.log("responce here is", res?.data?.accessToken, res?.data)
            toast.success("User Signup in Successfully");
            setusername('')
            setpassword('')
            setemail('')
            seterroremail('')
            seterrorpassowrd('')
            seterrorusername('')
            localStorage.setItem("eeee", JSON.stringify(res?.data));
            router.push('/emailverification')
          }
        })
        .catch(function (error) {
          seterroremail('')
          seterrorpassowrd('')
          seterrorusername('')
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

    if (!password || password.trim() === "") {
      seterrorpassowrd("Password is required");
      isValid = false;
    } else {
      seterrorpassowrd(null);
    }

    if (!username || username.trim() === "") {
      seterrorusername("Username is required");
      isValid = false;
    } else {
      seterrorusername(null);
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

  const Handlepassword = (e) => {
    setpassword(e)
    if (e === null || e === '') {
      seterrorpassowrd('Password is required')
    }
    else {
      seterrorpassowrd('')
    }
  }

  const Handleusername = (e) => {
    setusername(e)
    if (e === null || e === '') {
      seterrorusername('Username is required')
    }
    else {
      seterrorusername('')
    }
  }

  const GoogleSignUp = useGoogleLogin({
    onSuccess: async (codeResponse) => {
      if (codeResponse?.code) {
        SignupWithGoogle(codeResponse?.code)
      }
    },
    onError: (error) => {
      console.error("Google authentication failed:", error);
    },
    flow: "auth-code",
  });

  const SignupWithGoogle = (coderes) => {
    console.log("aaaaaaaaaaaa", typeof coderes, coderes)
    var config = {
      method: 'post',
      url: `http://192.168.30.61:8082/auth/users/signupWithGoogle`,
      data: {
        code: coderes,
      },
    };
    axios(config)
      .then(function (res) {
        if (res) {
          console.log("responce here is", res?.data?.data)
          toast.success("User Signup in Successfully");
          localStorage.setItem("eeee", JSON.stringify(res?.data));
          router.push('/emailverification')
        }
      })
      .catch(function (error) {
        // seterroremail('')
        // seterrorpassowrd('')
        // seterrorusername('')
        // console.log(error.message, "ssssss");
        toast.error(error?.response?.data?.message);

      });

  };

  return (
    <>
      <section className="Signup_main">
        <div className="contianer_signup">
          <div className="main_most">
            <div className="header_signup">
              <img src="\assets\landingassets\cryptobasicsvg.svg" alt="" />
              <div className="text_header_left">
                <p className="dont_have_account">Already have an account?</p>
                <Link href="/signin" className="dont_account">
                  Sign In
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
                <div className="right_main padding_top">
                  <h1 className="header_signup_text">Create Account</h1>
                  <p className="para_text_signup">
                    Enter your details below to create your account and get
                    started
                  </p>
                  <div className="email_input">
                    <p className="email_text">Username</p>
                    <input value={username} onChange={(e) => Handleusername(e.target.value)} type="text" placeholder="Enter username" />
                    <p className='danger'>{errorusername ? errorusername : ''}</p>
                  </div>
                  <div className="email_input">
                    <p className="email_text">Email Address</p>
                    <input value={email} onChange={(e) => Handleemail(e.target.value)} type="email" placeholder="Enter email" />
                    <p className='danger'>{erroremail ? erroremail : ''}</p>
                  </div>
                  <div className="email_input">
                    <p className="email_text">Password</p>
                    <div className="input_prnt">
                      <input value={password} onChange={(e) => Handlepassword(e.target.value)} type={passwordcheck === true ? "text" : "password"} placeholder="Enter password" />
                      <svg
                        className="svg_input"
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        onClick={() => setpasswordcheck(!passwordcheck)}
                      >
                        <path
                          d="M1.54651 9.26103C1.48401 9.09264 1.48401 8.90741 1.54651 8.73903C2.15529 7.26292 3.18865 6.00081 4.51559 5.1127C5.84253 4.22459 7.4033 3.75049 9.00001 3.75049C10.5967 3.75049 12.1575 4.22459 13.4844 5.1127C14.8114 6.00081 15.8447 7.26292 16.4535 8.73903C16.516 8.90741 16.516 9.09264 16.4535 9.26103C15.8447 10.7371 14.8114 11.9992 13.4844 12.8874C12.1575 13.7755 10.5967 14.2496 9.00001 14.2496C7.4033 14.2496 5.84253 13.7755 4.51559 12.8874C3.18865 11.9992 2.15529 10.7371 1.54651 9.26103Z"
                          stroke="#141519"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z"
                          stroke="#141519"
                          stroke-width="1.25"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>

                    </div>
                    <p className='danger'>{errorpassowrd ? errorpassowrd : ''}</p>

                  </div>
                  <div className="reminder_main">
                    {/* <div className="left_remider">
                      <input type="checkbox" />
                      <p className="text_reminder">Remember me</p>
                    </div> */}
                    <a className="forgetlink" href="#">
                      Forgot Password?
                    </a>
                  </div>
                  <button onClick={Signup} className={erroremail === '' && errorusername === '' && errorpassowrd === '' ? 'signin_button' : 'signin_button sgreeee'}>Sign In</button>
                  <div className="or_div">
                    <div className="line"></div>
                    <p className="text_or">OR</p>
                    <div className="line"></div>
                  </div>
                  <div className="button_platform">
                    <button onClick={() => GoogleSignUp()} className="google">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="27"
                        height="26"
                        viewBox="0 0 27 26"
                        fill="none"
                      >
                        <rect
                          x="0.75"
                          width="26"
                          height="26"
                          rx="13"
                          fill="#F3F3F3"
                        />
                        <path
                          d="M20.9999 13.1618C21.0005 12.6848 20.9594 12.2086 20.8769 11.7385H14.1407V14.4344H17.9989C17.92 14.865 17.7529 15.2754 17.5077 15.641C17.2625 16.0066 16.9443 16.3197 16.5723 16.5616V18.3115H18.8749C20.2231 17.0934 20.9999 15.2919 20.9999 13.1618Z"
                          fill="#4285F4"
                        />
                        <path
                          d="M14.1423 19.9999C16.0699 19.9999 17.6929 19.3796 18.8765 18.3102L16.5739 16.5603C15.933 16.9861 15.1076 17.2291 14.1423 17.2291C12.2792 17.2291 10.6978 15.9983 10.1324 14.3398H7.76031V16.1432C8.35483 17.3025 9.26645 18.2771 10.3934 18.9581C11.5204 19.6391 12.8183 19.9998 14.1423 19.9999Z"
                          fill="#34A853"
                        />
                        <path
                          d="M10.1326 14.3389C9.83368 13.4698 9.83368 12.5286 10.1326 11.6596V9.85614H7.76059C7.26047 10.8314 7 11.9078 7 12.9992C7 14.0907 7.26047 15.1671 7.76059 16.1423L10.1326 14.3389Z"
                          fill="#FBBC04"
                        />
                        <path
                          d="M14.1423 8.7712C15.161 8.75489 16.1452 9.13206 16.8824 9.82117L18.9211 7.82332C17.6284 6.63343 15.9157 5.98016 14.1423 6.00046C12.8183 6.00052 11.5204 6.3612 10.3934 7.04222C9.26645 7.72325 8.35483 8.69782 7.76031 9.85714L10.1324 11.6606C10.6978 10.002 12.2792 8.7712 14.1423 8.7712Z"
                          fill="#EA4335"
                        />
                      </svg>
                      Continue with Google
                    </button>
                    {/* <button className="google">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="27"
                        height="26"
                        viewBox="0 0 27 26"
                        fill="none"
                      >
                        <rect
                          x="0.75"
                          width="26"
                          height="26"
                          rx="13"
                          fill="#F3F3F3"
                        />
                        <path
                          d="M15.4811 8.24351C15.0012 8.83129 14.2334 9.29489 13.4657 9.22866C13.3697 8.43392 13.7456 7.5895 14.1854 7.06794C14.6653 6.4636 15.5051 6.03311 16.1848 6C16.2648 6.82786 15.9529 7.63917 15.4811 8.24351ZM16.1768 9.38596C15.0652 9.31973 14.1135 10.04 13.5856 10.04C13.0498 10.04 12.242 9.41907 11.3623 9.43563C10.2186 9.45219 9.15496 10.1228 8.57114 11.1907C7.3715 13.3266 8.25923 16.489 9.41888 18.2275C9.98671 19.0885 10.6665 20.0323 11.5622 19.9992C12.41 19.966 12.7459 19.4279 13.7696 19.4279C14.8013 19.4279 15.0972 19.9992 15.9929 19.9826C16.9206 19.966 17.5044 19.1216 18.0723 18.2606C18.7201 17.2838 18.984 16.3317 19 16.282C18.984 16.2655 17.2085 15.5618 17.1925 13.4425C17.1765 11.6709 18.5921 10.8264 18.6561 10.7768C17.8563 9.55153 16.6087 9.41907 16.1768 9.38596Z"
                          fill="#141519"
                        />
                      </svg>
                      Continue with Apple
                    </button> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Signup;
