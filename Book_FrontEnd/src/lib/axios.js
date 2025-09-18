import axios from "axios";

// Central axios instance for the app
// Base URL points to the backend running on http://localhost:8080
const api = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;


