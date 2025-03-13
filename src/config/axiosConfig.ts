import axios from "axios";

const baseURL =
  process.env.NODE_ENV === "development"
    ? "http://localhost:5000/api"
    : process.env.NEXT_PUBLIC_LIVE_API_URL;

const axiosInstance = axios.create({
  baseURL: baseURL,
});

export default axiosInstance;
