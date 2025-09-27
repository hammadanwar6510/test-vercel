import axios from "axios";
import { toast } from "react-toastify";

const API_BASE_URL = "https://dev-api-cryptobasic.quecko.org/";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// ✅ Request Interceptor (optional: add token)
// api.interceptors.request.use(
//   (config) => {
//     // const token = localStorage.getItem("token");
//     // if (token) {
//     //   config.headers.Authorization = `Bearer ${token}`;
//     // }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// ✅ Response Interceptor (error toast here)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "Something went wrong";

    if (error.response) {
      // Server error
      message =
        error.response.data?.message || `Error ${error.response.status}`;
    } else if (error.request) {
      // No response
      message = "No response from server";
    } else {
      // Request setup error
      message = error.message;
    }

    toast.error(message); // 🔥 show toast error
    return Promise.reject(error);
  }
);

export const getTopLosers = async (limit = 5, offset = 1) => {
  const response = await api.get(`/coins/TopLossers`, {
    params: { limit, offset },
  });
  return response.data;
};

export const getTopGainers = async (limit = 5, offset = 1) => {
  const response = await api.get(`/coins/TopGainers`, {
    params: { limit, offset },
  });
  return response.data;
};

export const getStatics = async (limit = 5, offset = 1) => {
  const response = await api.get(`/coins/Topstats/68caa4310350aadf632b3add`, {
    // params: { limit, offset },
  });
  return response.data;
};

export const getAllCryptos = async (limit = 10, offset = 1) => {
  const response = await api.get(`/coins/AllCrypto`, {
    params: { limit, offset },
  });
  return response.data;
};

export const getTrendingCryptos= async (limit = 20, offset = 1) => {
  const response = await api.get(`/coins/Trending`, {
    params: { limit, offset },
  });
  // console.log("@@@@@@@@@@@@",response?.data?.data?.coins)
  return response?.data?.data?.coins;
};
