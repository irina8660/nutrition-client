import axios from "axios";
import { getApiBaseUrl } from "@/lib/getApiBaseUrl";

export const instance = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});
