import axios from "axios";

const instance = axios.create({
  baseURL: "https://portfolio-cms-backend-by-ayush-verma.onrender.com",
  withCredentials: true,
});

export default instance;
