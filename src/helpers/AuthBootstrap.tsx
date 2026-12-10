"use client";

import { fetchUserInfo } from "@/services/userInfoService";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";

export const AuthBootstrap = () => {
  useEffect(() => {
      const restoreAuthSession = async() => {
          try { 
              await fetchUserInfo();
        
          } catch {
              useAuthStore.getState().clear();
        
    }
      } void restoreAuthSession();
  }, []);
  return null;
};
