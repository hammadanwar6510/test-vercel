// import showToast from "@/hooks/showToast";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Router, { useRouter } from "next/router";
import axios from "axios";
import { toast } from "react-toastify";

const Emailverification = () => {
  var router = useRouter();

  const [token, settoken] = useState(null);
  // const [reduxtabb, setreduxtabb] = useState(null);
  // const [data, setData] = useState(null);
  const [emailuser, setEmailuser] = useState("");
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [otpString, setOtpString] = useState(""); // new state
  // console.log("emailuser", emailuser?.email)
  var router = useRouter();
  // const apiurl = Environment?.api_url
  // const [password, setpassword] = useState(null)
  const [errorpassowrd, seterrorpassowrd] = useState("");

  const Verify = () => {
    if (ValidFeilds()) {
      const config = {
        method: "post",
        url: `http://192.168.30.61:8082/users/verify-otp`,
        headers: {
          Authorization: `Bearer ${emailuser?.accessToken}`, // ✅ send token
        },
        data: {
          otp: otpString,
        },
      };
      axios(config)
        .then(function (res) {
          if (res) {
            toast.success("Verifition Successfull");
            if (emailuser?.forget === true) {
              router.push("/resetyourpassword");
            }
            else {
              localStorage.removeItem("eeee");
              router.push("/signin");
            }
          }
        })
        .catch(function (error) {
          seterrorpassowrd("");
          toast.error(error?.response?.data?.message);
        });
    }
  };

  const ResendOtp = () => {
    const stored = localStorage.getItem("eeee");
    if (!stored) {
      console.error("No user found in localStorage");
      return;
    }

    const parsed = JSON.parse(stored);
    console.log("console ++++++++", parsed)
    // if (!parsed.accessToken) {
    //   console.error("Missing access token");
    //   return;
    // }
    const config = {
      method: "post",
      url: `http://192.168.30.61:8082/users/send-otp`,
      data: {
        email: emailuser?.email,
      },
    };
    axios(config)
      .then(function (res) {
        if (res) {
          console.log("otpfinal", res?.data?.data?.otpExpiresTime)
          toast.success("Otp Sent Successfully");
          if (res?.data?.data?.otpExpiresTime) {

            const updated = {
              ...parsed,
              data: {
                ...parsed.data,
                otpExpiresTime: res?.data?.data?.otpExpiresTime,
              },
            };
            // console.log(console.log("final data in url",updated))
            setCanResend(false)
            setEmailuser(updated?.data)
            localStorage.setItem("eeee", JSON.stringify(updated));
          }
        }
      })
      .catch(function (error) {
        seterrorpassowrd("");
        if (
          error.response &&
          error.response.data &&
          error.response.data.message
        ) {
          const errorMessage = error.response.data.message;
          toast.error(errorMessage);
        } else {
          console.log(error.message, "ssssss");
          toast.error("Error");
        }
      });
  };

  // console.log("otphere is", otp)

  const ValidFeilds = () => {
    let isValid = true;

    // check if otp array exists and all elements are filled
    if (!otp || otp.some((item) => item.trim() === "")) {
      seterrorpassowrd("Verification Code is required");
      isValid = false;
    } else {
      seterrorpassowrd(null);
    }

    return isValid;
  };

  useEffect(() => {
    // console.log("called this useffect or not")
    const emailuserss = JSON.parse(localStorage.getItem("eeee"));

    if (emailuserss) {
      setEmailuser(emailuserss?.data);
    }
  }, []);

  // console.log("emailfinal here", emailuser?.email)

  const handleChange = (e, index) => {
    let val = e.target.value.replace(/[^0-9]/g, "");
    if (val.length > 1) val = val.slice(0, 1);

    const newOtp = [...otp];
    newOtp[index] = val;
    setOtp(newOtp);

    // ✅ Update string state
    const joinedOtp = newOtp.join("");
    setOtpString(joinedOtp);

    // Auto focus next input if digit is entered
    if (val && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }

    // ✅ Real-time validation
    if (newOtp.some((item) => item.trim() === "")) {
      seterrorpassowrd("Verification Code is required");
    } else {
      seterrorpassowrd(null);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  const [timeLeft, setTimeLeft] = useState(0);
  const [canResend, setCanResend] = useState(false);

  useEffect(() => {
    if (!emailuser?.otpExpiresTime) return;

    const expiry = new Date(emailuser?.otpExpiresTime).getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = Math.max(0, Math.floor((expiry - now) / 1000)); // seconds left
      setTimeLeft(diff);

      if (diff <= 0) {
        setCanResend(true);
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [emailuser?.otpExpiresTime]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };
  //   showToast("success", "success", "Logged out successfully!");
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
                  {emailuser?.forget === true ?
                    (
                      <Link className="link_back" href="/forgetpassword">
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
                      </Link>
                    )
                    :
                    (
                      <Link className="link_back" href="/signup">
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
                      </Link>
                    )
                  }

                  <h1 className="header_signup_text">Verification Email</h1>
                  <p className="para_text_signup_otp">
                    A text message with 6-digit code has been sent to{" "}
                    <a className="gmail_text">{emailuser?.email}</a>.this helps
                    us keep you account secure by verifying that it's really
                    you.
                  </p>
                  <div className="input_otp">
                    {otp?.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-input-${index}`}
                        className="input_number"
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleChange(e, index)}
                        onKeyDown={(e) => handleKeyDown(e, index)}
                      />
                    ))}
                  </div>
                  <p className="danger">{errorpassowrd ? errorpassowrd : ""}</p>

                  {/* <a onClick={ResendOtp} className="resend_code" href="#">
                    Resend Codes
                  </a>
                  <button
                    onClick={Verify}
                    className={
                      errorpassowrd === ""
                        ? "signin_button"
                        : "signin_button sgreeee"
                    }
                  >
                    Continue
                  </button> */}
                  <div className="optdis">
                    <p>OTP expires in: {formatTime(timeLeft)}</p>
                    <a
                      onClick={
                        canResend ? ResendOtp : (e) => e.preventDefault()
                      }
                      className="resend_code"
                      href="#"
                      style={{
                        opacity: canResend ? 1 : 0.5,
                        pointerEvents: canResend ? "auto" : "none",
                        cursor: canResend ? "pointer" : "not-allowed",
                      }}
                    >
                      Resend Code
                    </a>
                  </div>
                  <button
                    onClick={Verify}
                    className={
                      errorpassowrd
                        ? "signin_button sgreeee"
                        : "signin_button "
                    }
                  >
                    Continue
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

export default Emailverification;
