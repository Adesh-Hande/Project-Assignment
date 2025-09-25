// import axios from "axios";

// // Change baseURL if your backend runs elsewhere
// const API = axios.create({ baseURL: "http://localhost:5000/api/v1" });

// // Attach JWT token if exists
// API.interceptors.request.use((req) => {
//   const token = localStorage.getItem("token");
//   if (token) req.headers.Authorization = `Bearer ${token}`;
//   return req;
// });

// export default API;


// import axios from "axios";

// const API = axios.create({
//   baseURL: "http://localhost:5000" // Backend URL
// });

// export default API;


import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000", // backend URL
});

// Attach JWT token to every request if it exists
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
