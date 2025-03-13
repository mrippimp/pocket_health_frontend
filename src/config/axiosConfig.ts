import axios from "axios";

const baseURL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api"
    : process.env.LIVE_API;

const axiosInstance = axios.create({
  baseURL: baseURL,
});

export default axiosInstance;
