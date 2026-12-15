import { instance } from "@/api/apiClient";
import { apiRoutes } from "@/api/apiRoutes";
import { useAuthStore } from "@/store/authStore";

export const fetchUserInfo = async () => {
  const responce = await instance.get(apiRoutes.userInfo);
  const user = responce.data;
  useAuthStore.getState().setUserInfo(user);
  useAuthStore.getState().setIsLoggedIn(true);
};
