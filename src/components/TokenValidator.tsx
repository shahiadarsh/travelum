"use client";

import { useEffect } from "react";
import userAxiosInstance from "@/config/userAxios";

export default function TokenValidator() {
  useEffect(() => {
    const validateTokenOnStartup = async () => {
      // Only validate if we have a token
      const accessToken = localStorage.getItem("accessToken");
      const user = localStorage.getItem("user");

      if (!accessToken || !user) return;

      try {
        // This request will trigger the token refresh interceptor if needed
        await userAxiosInstance
          .get("/user/validate-token")
          .catch(async (_error) => {
            // The interceptor will handle token refresh if needed
            console.log("Token validation handled by interceptor");
          });
      } catch (error) {
        console.error("Token validation failed:", error);
      }
    };

    // Run token validation when the app starts
    validateTokenOnStartup();
  }, []);

  // This component doesn't render anything
  return null;
}
