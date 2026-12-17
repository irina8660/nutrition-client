import { instance } from "@/api/apiClient";
import { apiRoutes } from "@/api/apiRoutes";

type regPayload = {
  name?: string;
  email: string;
  password: string;
};

type logInPayload = {
  email: string;
  password: string;
};

export const authService = {
  register: async function register(payload: regPayload) {
    const response = await instance.post(apiRoutes.signUp, payload);
    console.log("REGISTER RESPONCE", response);
    return response.data;
  },
  logIn: async function logIn(payload: logInPayload) {
    const responce = await instance.post(apiRoutes.logIn, payload);
    console.log("LOGIN RESPONCE", responce);
    return responce.data;
  },
  refresh: async function refresh() {
    const responce = await instance.post(apiRoutes.refresh);
    return responce.data;
  },
};
