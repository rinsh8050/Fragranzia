import axios from "axios";

const apiUrl = "http://localhost:5000";

export const BASE_URL = apiUrl;
export const MEDIA_URL = "";

export const axiosPublic = axios.create({
  baseURL: BASE_URL
});

export const axiosPrivate = axios.create({
  baseURL: BASE_URL
});