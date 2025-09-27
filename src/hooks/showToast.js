"use client"; // make sure this is client only

import { toast } from "react-toastify";
import CustomToast from "./CustomToast";

const showToast = (type, title, message) => {
  if (typeof window === "undefined") return; // prevent SSR crash

  toast(<CustomToast type={type} title={title} message={message} />, {
    autoClose: 9000,
    hideProgressBar: true,
    closeOnClick: true,
    draggable: false,
  });
};

export default showToast;
