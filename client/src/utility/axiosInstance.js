import axios from "axios";

let setGlobalLoading;

export const bindLoader = (setLoading) => {
  setGlobalLoading = setLoading;
};

const axiosInstance = axios.create({
  baseURL: "http://localhost:8700/api/v1",
});

axiosInstance.interceptors.request.use(
  (config) => {
    setGlobalLoading && setGlobalLoading(true);
    return config;
  },
  (error) => {
    setGlobalLoading && setGlobalLoading(false);
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    setGlobalLoading && setGlobalLoading(false);
    return response;
  },
  (error) => {
    setGlobalLoading && setGlobalLoading(false);
    return Promise.reject(error);
  },
);

export default axiosInstance;
