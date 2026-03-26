import axios from "axios";

const API = axios.create({
  baseURL: "ecommerce-backend-production-dad3.up.railway.app/api"
});

export default API;
