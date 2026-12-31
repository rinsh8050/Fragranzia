import axios from "axios";

const apiUrl = "https://fragranzia-j6zg.onrender.com";

export const BASE_URL = apiUrl;
export const MEDIA_URL = "";

export const axiosPublic = axios.create({
  baseURL: BASE_URL
});

export const axiosPrivate = axios.create({
  baseURL: BASE_URL
});