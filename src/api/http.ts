import axios from "axios";

const http = axios.create({
    baseURL: "https://localhost:7067/api",
    headers: {
        "Content-Type": "application/json",
    },
});

http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      localStorage.removeItem("expiresIn");
      
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);


export default http;
