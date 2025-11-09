import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.0.100:8080/api/auth",
});

export default API;
