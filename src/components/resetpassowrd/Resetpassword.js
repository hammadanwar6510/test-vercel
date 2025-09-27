import Link from "next/link";
import React, { useState, useEffect } from "react";
import Router, { useRouter } from 'next/router';
import axios from "axios";
import { toast } from "react-toastify";

const Resetpassword = () => {
  var router = useRouter();

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [emailuser, setEmailuser] = useState("");

  // Password validation rules
  const rules = {
    minLength: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[!@#$%^&*]/.test(password),
  };

  // Check if all rules are valid
  const allValid = Object.values(rules).every(Boolean);

  // Check confirm password match
  const isMatch = password && confirm && password === confirm;

  // Final condition for enabling "signin_button"
  const canSubmit = allValid && isMatch;

  const ResetPassword = () => {
    const config = {
      method: "post",
      url: `http://192.168.30.61:8082/users/restPassword`,
      headers: {
        Authorization: `Bearer ${emailuser?.accessToken}`, // ✅ send token
      },
      data: {
        email: emailuser?.email,
        password: password,
        confirmPassword: confirm
      },
    };
    axios(config)
      .then(function (res) {
        if (res) {
          toast.success("Reset Password Done");
          localStorage.removeItem("eeee");
          router.push("/signin");
        }
      })
      .catch(function (error) {
        toast.error(error?.response?.data?.message);
      });

  };

  useEffect(() => {
    // console.log("called this useffect or not")
    const emailuserss = JSON.parse(localStorage.getItem("eeee"));
    if (emailuserss) {
      setEmailuser(emailuserss?.data);
    }
  }, []);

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
                    playsInline="playsInline"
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
                <div className="right_main padding_reset">
                  <a className="link_back" href="/forgetpassword">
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
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9.5 15.2916L3.95833 9.74992L9.5 4.20825"
                        stroke="#0070C5"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>{" "}
                    Back
                  </a>
                  <h1 className="header_signup_text">Reset your Password</h1>
                  <p className="para_text_signup">
                    New password must be different from old ones.
                  </p>

                  {/* New Password */}
                  <div className="email_input">
                    <p className="email_text">New Password</p>
                    <div className="resetpassword_input">
                      <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="password_input"
                      />
                      <svg
                        className="eyebutton"
                        onClick={() => setShowPassword(!showPassword)}
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        style={{ cursor: "pointer" }}
                      >
                        <path
                          d="M1.54651 9.26103C1.48401 9.09264 1.48401 8.90741 1.54651 8.73903C2.15529 7.26292 3.18865 6.00081 4.51559 5.1127C5.84253 4.22459 7.4033 3.75049 9.00001 3.75049C10.5967 3.75049 12.1575 4.22459 13.4844 5.1127C14.8114 6.00081 15.8447 7.26292 16.4535 8.73903C16.516 8.90741 16.516 9.09264 16.4535 9.26103C15.8447 10.7371 14.8114 11.9992 13.4844 12.8874C12.1575 13.7755 10.5967 14.2496 9.00001 14.2496C7.4033 14.2496 5.84253 13.7755 4.51559 12.8874C3.18865 11.9992 2.15529 10.7371 1.54651 9.26103Z"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Password Rules */}
                  <div className="password_rules">
                    <div className="first_rule">
                      <img
                        src={
                          rules.minLength
                            ? "/assets/ticksvg.svg"
                            : "/assets/needsvg.svg"
                        }
                        alt=""
                      />
                      <p className="text_rule">Minimum 8 characters</p>
                    </div>
                    <div className="first_rule">
                      <img
                        src={
                          rules.uppercase
                            ? "/assets/ticksvg.svg"
                            : "/assets/needsvg.svg"
                        }
                        alt=""
                      />
                      <p className="text_rule">
                        At least one uppercase letter (A–Z)
                      </p>
                    </div>
                    <div className="first_rule">
                      <img
                        src={
                          rules.lowercase
                            ? "/assets/ticksvg.svg"
                            : "/assets/needsvg.svg"
                        }
                        alt=""
                      />
                      <p className="text_rule">
                        At least one lowercase letter (a–z)
                      </p>
                    </div>
                    <div className="first_rule">
                      <img
                        src={
                          rules.number
                            ? "/assets/ticksvg.svg"
                            : "/assets/needsvg.svg"
                        }
                        alt=""
                      />
                      <p className="text_rule">At least one number (0–9)</p>
                    </div>
                    <div className="first_rule">
                      <img
                        src={
                          rules.special
                            ? "/assets/ticksvg.svg"
                            : "/assets/needsvg.svg"
                        }
                        alt=""
                      />
                      <p className="text_rule">
                        At least one special character (e.g. !@#$%^&*)
                      </p>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div className="email_input">
                    <p className="email_text">Confirm Password</p>
                    <div className="resetpassword_input">
                      <input
                        type={showConfirm ? "text" : "password"}
                        placeholder="Enter your confirm password"
                        value={confirm}
                        onChange={(e) => setConfirm(e.target.value)}
                        className={`password_input ${confirm && !isMatch ? "error" : ""
                          }`}
                      />
                      <svg
                        className="eyebutton"
                        onClick={() => setShowConfirm(!showConfirm)}
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        style={{ cursor: "pointer" }}
                      >
                        <path
                          d="M1.54651 9.26103C1.48401 9.09264 1.48401 8.90741 1.54651 8.73903C2.15529 7.26292 3.18865 6.00081 4.51559 5.1127C5.84253 4.22459 7.4033 3.75049 9.00001 3.75049C10.5967 3.75049 12.1575 4.22459 13.4844 5.1127C14.8114 6.00081 15.8447 7.26292 16.4535 8.73903C16.516 8.90741 16.516 9.09264 16.4535 9.26103C15.8447 10.7371 14.8114 11.9992 13.4844 12.8874C12.1575 13.7755 10.5967 14.2496 9.00001 14.2496C7.4033 14.2496 5.84253 13.7755 4.51559 12.8874C3.18865 11.9992 2.15529 10.7371 1.54651 9.26103Z"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 11.25C10.2426 11.25 11.25 10.2426 11.25 9C11.25 7.75736 10.2426 6.75 9 6.75C7.75736 6.75 6.75 7.75736 6.75 9C6.75 10.2426 7.75736 11.25 9 11.25Z"
                          stroke="#141519"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    {/* Error Message */}
                    {confirm && !isMatch && (
                      <p className="error_text">Your password don’t match.</p>
                    )}
                  </div>

                  {/* Button */}
                  {canSubmit ? (
                    <button onClick={ResetPassword} className="signin_button">Reset Password</button>
                  ) : (
                    <button className="reset_button" disabled>
                      Reset Password
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Resetpassword;
